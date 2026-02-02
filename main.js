import { classLinkedList } from "./linkedList.js";
import { classNode} from "./node.js";



const testNode = new classNode("test Node")
const testNode2 = new classNode("test node 2")
const testNode3 = new classNode("test node 3")

const testNode4 = new classNode("test node 4")

const testLinkedList = new classLinkedList()

testLinkedList.appendNode(testNode)
testLinkedList.appendNode(testNode2)
testLinkedList.appendNode(testNode3)
testLinkedList.appendNode(testNode4)



// testLinkedList.head = testNode4
// console.log(testNode)
// console.log(testLinkedList)
// console.log(testLinkedList.tail())
// console.log(testLinkedList.gethead())

// testLinkedList.prependNode(testNode4)







