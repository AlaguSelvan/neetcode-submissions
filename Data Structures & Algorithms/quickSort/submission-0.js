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

    sort(pairs, l, r) {
        if((r - l + 1) <= 1) {
            return pairs;
        }
        let pivot = pairs[r];
        let left = l;
        for(let i = l; i < r; i++) {
            if(pairs[i].key < pivot.key) {
                let temp = pairs[left];
                pairs[left] = pairs[i];
                pairs[i] = temp;
                left++;
            }
        }
        pairs[r] = pairs[left];
        pairs[left] = pivot;


        this.sort(pairs, l, left - 1);
        this.sort(pairs, left + 1, r);

    }

    quickSort(pairs) {
        this.sort(pairs, 0, pairs.length - 1);
        return pairs
    }
}
