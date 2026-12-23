class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        let memo = {}
        function recursion(n) {
            if(n === 0) return 0;
            if (n <= 2) return n;
            if(memo[n]) return memo[n];
            const first = recursion(n - 1);
            const second = recursion(n - 2);
            memo[n - 1] = first;
            memo[n - 2] = second;
            return first + second;
        }
        return recursion(n);
    }
}
