package advent.a2022;

import java.io.File;
import java.io.IOException;
import java.io.PrintStream;
import java.nio.file.Files;
import java.util.*;

public class Day07A {
    
    public static void main(String[] args) throws IOException {
        new Day07A().run(); 
    }
    
    long deleteNeeded;
    long smallestDeletion;
    
    public void run() throws IOException {
        Logger LOGGER = new Logger();
        LOGGER.level = 3;
                
        List<String> lines = Files.readAllLines(new File("C:/temp/aoc2022/input7a.txt").toPath());
        
        Node root = new Node();
        Node currentNode = root;
        
        for (String line : lines) {
            System.out.println(line);
            String[] parts = line.split(" ");
            if (parts[0].equals("$")) {
                if (parts[1].equals("cd")) {
                    if (parts[2].equals("..")) {
                        System.out.println(" > currentNode: " + currentNode);
                        System.out.println(" > currentNode.parent: " + currentNode.parent);
                        currentNode = currentNode.parent;
                        System.out.println(" > currentNode: " + currentNode);
                    } else if (parts[2].equals("/")) {
                        currentNode = root;
                    } else {
                        currentNode = currentNode.children.get(parts[2]);
                    }
                    //System.out.println(" > currentNode: " + currentNode);
                } else {
                    System.out.println(" > ls: nop");
                }

            } else if (parts[0].equals("dir")) {
                if (currentNode.children.get(parts[1]) == null) {
                    Node node = new Node(parts[1], currentNode);
                    currentNode.children.put(parts[1], node);
                    System.out.println(" > create subdir: " + node);
                }
            } else {
                long fileSize = Long.parseLong(parts[0]);
                
                Node node = currentNode;

                while (node != null) {
                    node.size += fileSize;
                    System.out.println(" > update size: " + node);
                    node = node.parent;
                }
                
            }
            System.out.println(" >> currentNode: " + currentNode);
        }
        
        long MAX = 70_000_000L;
        long NEEDED = 30_000_000L;
        
        long actualFreeSpace = MAX - root.size;
        System.out.println("actualFreeSpace: " + actualFreeSpace);
        deleteNeeded = NEEDED - actualFreeSpace;
        System.out.println("deleteNeeded: " + deleteNeeded);
        
        smallestDeletion = Long.MAX_VALUE;
        
        System.out.println("Response A: " + browseTree(root, 1));
        System.out.println("Response B: " + smallestDeletion);

    }

    long browseTree(Node node, int depth) {
        String indent = "";
        for (int i = 0; i < depth; i++) indent +=  "  ";
        System.out.println(indent + "! node: " + node);
        
        if (node.size >= deleteNeeded) {
            smallestDeletion = Math.min(smallestDeletion, node.size);
        }
        
        long result = 0;
        
        if (node.size <= 100_000) result = node.size;
        for (Node child : node.children.values()) {
            result += browseTree(child, depth + 1);
        }
        
        return result;
    }
    
    class Node {
        String name = "/";
        long size;
        Map<String, Node> children = new HashMap<>();
        Node parent;
        
        public Node() {}
        
        public Node(String name, Node parent) {
            this.name = name;
            this.parent = parent;
        }

        @Override
        public String toString() {
            return "Node [name= " + name + ", size= " + size + ", children=" + children.size() + ", parent=" + (parent != null) + "]";
        }
        
    }
    
    class Logger {
        public int LEVEL_INFO = 1; // Echo des données en entrée 
        public int LEVEL_DEBUG = 2; // Infos de debug qu'on se permet d'écrire à l'exécution réelle
        public int LEVEL_TRACE = 3; // Infos de debug lors des exécutions dans l'IDE
        public int level = LEVEL_DEBUG;
        public PrintStream printer = System.out;
        
        public Logger() {
        }
        
        public Logger(int level) {
            this.level = level;
        }
        
        public void info(Object... objects) {
            log(objects);
        }
        
        public void debug(Object... objects) {
            if (level >= LEVEL_DEBUG) log(objects);
        }
        
        public void trace(Object... objects) {
            if (level >= LEVEL_TRACE) log(objects);
        }
        
        private void log(Object... objects) {
            StringBuilder sb = new StringBuilder();
            for (Object o : objects) {
                sb.append("" + o + " ");
            }
            printer.println(sb.toString());
        }

    }

}
