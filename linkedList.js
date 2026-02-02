class classLinkedList{

    constructor(){
        this.head = null;
    }

    endNode(node){

        if(node.next == null){

            return node
        } else{
            return this.endNode(node.next)

        }
    }

    tail(){

        if(this.head == null){

            return null

        } else if (this.head.next == null){

            return this.head
        }
        
        else{

            let current  = this.head

            return this.endNode(current)
            
        }

    }

    gethead(){


        if(this.head == null){

            return null

        } else{

            return this.head
        }
    }

    appendNode(node){

        const endNode = this.tail();

        if(this.head ==null){
            this.head = node;
        } else if(endNode.next == null){

            endNode.next = node;

        }
    }

    prependNode(node){

        node.next = this.head;
        this.head = node;

    }

    size(){

        if(this.head == null){

            return 0;
        } else if (this.head.next == null){

            return 1;
        } else {


            let counter = 1
            let current = this.head

            while(current.next != null){

                current = current.next;

                counter++
            }

        return counter
        }

    }

    at(index){
        let counter = 0;

        let currentNode = this.head

        const size = this.size()

        if (index <0 || index >= size){

            return undefined
        }
        
        while(counter < index){

            currentNode = currentNode.next
            counter++
        }

        return currentNode.node
    }

    pop(){

        

        const headNode = this.gethead();

        const tempNode = headNode.next;

        if(headNode.node == undefined || headNode.node == null){

            return undefined;
        }

        else{
            this.head = tempNode;

            return this.head.node

        }


    }

    contains(value){

        let current = this.head

        while(current){

            if(current.node == value){

                return true
            }

            current = current.next

        }

        return false

    }

    findIndex(value){

        let current = this.head

        let counter = 0;

        while(current){

            if(current.node == value){

                return counter
            }

            current = current.next
            counter ++

        }

        return -1


    }

    toString(){

        let stringifiedList = "";

        let current = this.head

        while(current){

            stringifiedList += `(${current.node}) ->`;

            current = current.next;
        }
        return stringifiedList += "null"

    }
}




export{classLinkedList}
