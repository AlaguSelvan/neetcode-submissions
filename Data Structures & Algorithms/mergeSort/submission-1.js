/** Pair class to store key-value pairs */
// class Pair {
//   /**
//    * @param {number} key The key to be stored in the pair
//    * @param {string} value The value to be stored in the pair
//    */
//   constructor(key, value) {
//       this.key = key;
//       this.value = value;
//   }
// }
class Solution {
    /**
     * @param {Pair[]} pairs
     * @returns {Pair[]}
     */
    mergeSort(pairs) {
        if(!pairs) return []
        return this.mergeSortHelper(pairs, 0, pairs.length - 1)
    }

    mergeSortHelper(arr, start, end) {
        
        if(((end - start) + 1) <= 1) return arr 

        let middle = Math.floor((start + end) / 2)

        this.mergeSortHelper(arr, start, middle);
        this.mergeSortHelper(arr, middle + 1, end);

        this.merge(arr, start, middle, end);
        return arr;
    }

    merge(arr, start, middle, end) {
        let L = arr.slice(start, middle + 1);
        let R = arr.slice(middle + 1, end + 1);

        let i = 0; // ptr to left
        let j = 0; // ptr to right
        let k = start; // ptr to original

        while(i < L.length && j < R.length) {
            if(L[i].key <= R[j].key) {
                arr[k] = L[i];
                i++;
            } else {
                arr[k] = R[j];
                j++;
            }
            k++;
        }

        while(i < L.length) {
            arr[k] = L[i];
            k++;
            i++;
        }

        while(j < R.length) {
            arr[k] = R[j];
            k++;
            j++;
        }
    }
}
