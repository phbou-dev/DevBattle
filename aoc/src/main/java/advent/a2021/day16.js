
function decodeLiteralValue(buffer) {
	let valueBits = "";
	while (true) {
		const prefix = buffer.message.charAt(buffer.ptr);
		buffer.ptr += 1;
		valueBits += buffer.message.substring(buffer.ptr, buffer.ptr + 4);
		buffer.ptr += 4;
		if (prefix === '0') break;
	}
	return parseInt(valueBits, 2);
}

function decodeNextPacket(buffer) {
	if (buffer.ptr + 6 > buffer.message.length) {
		return null; // Not enough bits for a packet header
	}
	const startPtr = buffer.ptr;
		
	const version = parseInt(buffer.message.substring(buffer.ptr, buffer.ptr + 3), 2);
	buffer.ptr += 3;
	const type = parseInt(buffer.message.substring(buffer.ptr, buffer.ptr + 3), 2);
	buffer.ptr += 3;
	
	if (type == 4) {
		const val = decodeLiteralValue(buffer);
		return { version, type, val, len: buffer.ptr - startPtr};
	} else {
		// Operator packet
		const lengthTypeId = buffer.message.charAt(buffer.ptr);
		buffer.ptr++;
		
		const packet = { version, type };
		if (lengthTypeId === '0') {
			packet.totalLength = parseInt(buffer.message.substring(buffer.ptr, buffer.ptr + 15), 2);
			buffer.ptr += 15;
		} else {
			packet.numberOfSubPackets = parseInt(buffer.message.substring(buffer.ptr, buffer.ptr + 11), 2);
			buffer.ptr += 11;
		}
		packet.len = buffer.ptr - startPtr;
		return packet;
	}
}

function assert(condition, message){
	if (!condition) throw new Error(message);
}

function test(buffer) {
	let test = decodeNextPacket({message: "110100101111111000101000", ptr: 0});
	console.log("test", test);
	assert(test.version == 6, "AA0");
	assert(test.type == 4, "AA1");
	assert(test.val == 2021, "AA2");
	
	const buffer1 = {message: "00111000000000000110111101000101001010010001001000000000", ptr: 0};
	let op1 = decodeNextPacket(buffer1);
	let val11 = decodeNextPacket(buffer1);
	let val21 = decodeNextPacket(buffer1);

	console.log("op1", op1);
	console.log("val11", val11);
	console.log("val21", val21);
	
	assert(op1.version == 1, "AB0");
	assert(op1.type == 6, "AB1");
	
	assert(val11.version == 6, "AC0");
	assert(val11.type == 4, "AC1");
	assert(val11.val == 10, "AC2");	

	assert(val21.version == 2, "AD0");
	assert(val21.type == 4, "AD1");
	assert(val21.val == 20, "AD2");	

	const buffer2 = {message: "11101110000000001101010000001100100000100011000001100000", ptr: 0};

	console.log("Packets:");
	while (true) {
		let packet = decodeNextPacket(buffer2);
		console.log(">", packet);
		if (packet == null) break;
	}
		
}

function hexToBinary(hexString) {
	let binaryString = "";
	for (let i = 0; i < hexString.length; i++) {
		const hexDigit = hexString.charAt(i);
		const binaryDigit = parseInt(hexDigit, 16).toString(2).padStart(4, '0');
		binaryString += binaryDigit;
	}
    return binaryString;
}
	
function resolve1(line) {
	
	const buffer = {message: hexToBinary(line), ptr: 0};

	let result = 0;	
	console.log("Packets:");
	while (true) {
		let packet = decodeNextPacket(buffer);
		console.log(">", packet);
		if (packet == null) break;
		result += packet.version;
	}
    
    console.log("result", result)
    return result
}

function structure(packets) {
	
	const packet = packets.shift();
	if (packet.val != undefined) {
		return packet;
	}

	packet.subPackets = [];

    if (packet.totalLength != undefined) {
		const subPackets = [];
        let readLength = 0;
		while (true) {
			const subPacket = packets.shift()
			subPackets.push(subPacket);
			readLength += subPacket.len;
			if (readLength >= packet.totalLength) break;
		}
		
		while (subPackets.length > 0) {
			packet.subPackets.push(structure(subPackets));
		}			

	} else {
		for (let i = 0; i < packet.numberOfSubPackets; i++) {
			packet.subPackets.push(structure(packets));
		}
	} 
	
	return packet;
}	

function printStructure(packet, indent) {
	console.log(indent, ">", {version: packet.version, type: packet.type, val: packet.val});
	
	if (packet.subPackets != undefined) {
		packet.subPackets.forEach(sp => printStructure(sp, indent + "  "));
	}   
}

function getValue(packet) {
	if (packet.val != undefined) {
		return packet.val;
	} else {
		const values = packet.subPackets.map(sp => getValue(sp));
		switch (packet.type) {
			case 0: return values.reduce((a, b) => a + b, 0); // sum
			case 1: return values.reduce((a, b) => a * b, 1); // product
			case 2: return Math.min(...values); // min
			case 3: return Math.max(...values); // max
			case 5: return values[0] > values[1] ? 1 : 0; // greater than
			case 6: return values[0] < values[1] ? 1 : 0; // less than
			case 7: return values[0] === values[1] ? 1 : 0; // equal to
			default: throw new Error("Unknown packet type: " + packet.type);
		}
	}   
}
	
function resolve2(line) {
	
	const buffer = {message: hexToBinary(line), ptr: 0};

	const packets = [];
	console.log("Packets:");
	let i = 1;
	while (true) {
		let packet = decodeNextPacket(buffer);
		console.log(">", i++, "=", packet);
		if (packet == null) break;
		packets.push(packet);
	}

	const root = structure(packets);
	printStructure(root, "");
	
	let result = getValue(root);    
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "16"

let filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

test();

if (resolve1("8A004A801A8002F478", false) != 16) throw new Error("A1")
console.log("sample 1 / sample OK");

if (resolve1("620080001611562C8802118E34", false) != 12) throw new Error("A2")
console.log("sample 2 / sample OK");

if (resolve1("C0015000016115A2E0802F182340", false) != 23) throw new Error("A3")
console.log("sample 3 / sample OK");

if (resolve1("A0016C880162017C3686B18A3D4780", false) != 31) throw new Error("A4")
console.log("sample 4 / sample OK");

if (resolve1(lines[0].trim(), false) != 991) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2("C200B40A82", true) != 3) throw new Error("C1")
console.log("exo 2 / sample 1 OK");

if (resolve2("880086C3E88112", true) != 7) throw new Error("C2")
console.log("exo 2 / sample 2 OK");

if (resolve2("CE00C43D881120", true) != 9) throw new Error("C3")
console.log("exo 2 / sample 3 OK");

if (resolve2("D8005AC2A8F0", true) != 1) throw new Error("C4")
console.log("exo 2 / sample 4 OK");

if (resolve2("F600BC2D8F", true) != 0) throw new Error("C5")
console.log("exo 2 / sample 5 OK");

if (resolve2("9C005AC2F8F0", true) != 0) throw new Error("C6")
console.log("exo 2 / sample 6 OK");

if (resolve2("9C0141080250320F1802104A08", true) != 1) throw new Error("C7")
console.log("exo 2 / sample 7 OK");

if (resolve2(lines[0].trim(), false) != 1264485568252) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}