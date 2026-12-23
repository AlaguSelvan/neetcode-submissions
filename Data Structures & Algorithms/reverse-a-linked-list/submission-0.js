/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head) {
        let prev = null;
        let sent = head;
        while(sent !== null) {
            let next = sent.next;
            let curr = sent;
            sent.next = prev;
            prev = curr;
            sent = next;
        }
        return prev;
    }
}
