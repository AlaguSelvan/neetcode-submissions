class Solution {
    /**
     * @param {<Array<number>} profit
     * @param {<Array<number>} weight
     * @param {number} capacity
     * @returns {number}
     */
    maximumProfit(profit, weight, capacity) {
        
        let maxProfit = -Infinity;
        function backTrack(i = 0, currProfit = 0, currCapacity = capacity) {
            if(i >= profit.length || currCapacity < 0) {
                maxProfit = Math.max(currProfit, maxProfit);
                return;
            }

            // Include current item (only if it doesn't exceed capacity)
            if (currCapacity >= weight[i]) {
                backTrack(i + 1, currProfit + profit[i], currCapacity - weight[i]);
            }

            backTrack(i + 1, currProfit, currCapacity);
        }

        backTrack(0, 0, capacity)
        return maxProfit
    }
}
