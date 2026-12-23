class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        let memo = {}
        function recursion(n) {
            if(n === 0) return 0;
            if (n === 1) return 1;
            if (n === 2) return 2;
            if(memo[n]) return memo[n];
            const first = recursion(n - 1);
            const second = recursion(n - 2);
            return first + second;
        }
        return recursion(n);
    }
}
