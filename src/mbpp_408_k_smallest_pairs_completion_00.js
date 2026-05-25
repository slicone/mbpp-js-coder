//Write a function to find k number of smallest pairs which consist of one element from the first array and one element from the second array.
function k_smallest_pairs(nums1, nums2, k){

    let result = [];
    if (nums1.length === 0 || nums2.length === 0) return result;
    let minHeap = new MinHeap();
    for(let i=0;i<Math.min(k,nums1.length);i++){
        minHeap.push([nums1[i],nums2[0],0]);
    }
    while(minHeap.size() > 0 && result.length < k){
        let [num1,num2,index] = minHeap.pop();
        result.push([num1,num2]);
        if(index+1 < nums2.length){
            minHeap.push([num1,nums2[index+1],index+1]);
        }
    }
    return result;
}
class MinHeap{
    constructor(){
        this.heap = [];
    }
    size(){
        return this.heap.length;
    }
    push(value){
        this.heap.push(value);
        this.bubbleUp(this.size()-1);
    }
    pop(){
        if(this.size()===0) return null;
        let root = this.heap[0];
        this.heap[0] = this.heap[this.size()-1];
        this.heap.pop();
        this.bubbleDown(0);
        return root;
    }
    bubbleUp(i){
        if(i===0) return;
        let parentIndex = Math.floor((i-1)/2);
        if(this.heap[parentIndex][0]+this.heap[parentIndex][1]>this.heap[i][0]+this.heap[i][1]){
            let temp = this.heap[parentIndex];
            this.heap[parentIndex] = this.heap[i];
            this.heap[i] = temp;
            this.bubbleUp(parentIndex);
        }
    }
    bubbleDown(i){
        let leftChild = 2*i+1;
        let rightChild = 2*i+2;
        let smallestIndex = i;
        if(leftChild<this.size() && this.heap[leftChild][0]+this.heap[leftChild][1]<this.heap[smallestIndex][0]+this.heap[smallestIndex][1]){
            smallestIndex = leftChild;
        }
        if(rightChild<this.size() && this.heap[rightChild][0]+this.heap[rightChild][1]<this.heap[smallestIndex][0]+this.heap[smallestIndex][1]){
            smallestIndex = rightChild;
        }
        if(smallestIndex!==i){
            let temp = this.heap[smallestIndex];
            this.heap[smallestIndex] = this.heap[i];
            this.heap[i] = temp;
            this.bubbleDown(smallestIndex);
        }
    }
}
