//Write a function to find the n largest integers from a given array of numbers, returned in descending order.
function heap_queue_largest(nums, n){

    let maxHeap = new MaxHeap();
    for(let i=0;i<nums.length;i++){
        if(maxHeap.size() < n){
            maxHeap.insert(nums[i]);
        }else{
            if(nums[i] > maxHeap.peek()){
                maxHeap.extractMax();
                maxHeap.insert(nums[i]);
            }
        }
    }

    let result = [];
    while(!maxHeap.isEmpty()){
        result.push(maxHeap.extractMax());
    }

    return result.reverse();
}

class MaxHeap {
    constructor(){
        this.heap = [];
    }

    size(){
        return this.heap.length;
    }

    isEmpty(){
        return this.size() === 0;
    }

    insert(value){
        this.heap.push(value);
        this.bubbleUp(this.size()-1);
    }

    extractMax(){
        if(this.isEmpty()) throw "Heap is empty";
        let max = this.heap[0];
        this.heap[0] = this.heap[this.size()-1];
        this.heap.pop();
        this.bubbleDown(0);
        return max;
    }

    peek(){
        if(this.isEmpty()) throw "Heap is empty";
        return this.heap[0];
    }

    bubbleUp(index){
        while(index > 0 && this.heap[index] > this.heap[Math.floor((index-1)/2)]){
            [this.heap[index], this.heap[Math.floor((index-1)/2)]] = [this.heap[Math.floor((index-1)/2)], this.heap[index]];
            index = Math.floor((index-1)/2);
        }
    }

    bubbleDown(index){
        let leftChild = 2 * index + 1;
        let rightChild = 2 * index + 2;

        let largestIndex = index;

        if(leftChild < this.size() && this.heap[leftChild] > this.heap[largestIndex]){
            largestIndex = leftChild;
        }

        if(rightChild < this.size() && this.heap[rightChild] > this.heap[largestIndex]){
            largestIndex = rightChild;
        }

        if(largestIndex !== index){
            [this.heap[index], this.heap[largestIndex]] = [this.heap[largestIndex], this.heap[index]];
            this.bubbleDown(largestIndex);
        }
    }
}
