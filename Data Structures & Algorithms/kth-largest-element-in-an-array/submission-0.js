class MaxHeap {
    constructor(arr) {
        this.arr = arr;
        this.arr.sort((a, b) => a - b)
    }
    poll() {
        return this.arr.pop();
    }
    peek() {
        return this.arr[this.arr.length - 1]
    }
}


class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums, k) {
        const heap = new MaxHeap(nums);
        let i = k;
        let largestNumber;
        while(i > 0) {
            largestNumber = heap.poll();
            i--;
        }
        return largestNumber;
    }
}
