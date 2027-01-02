class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let profit = 0, minPrice = Infinity;
        for (let i = 0; i < prices.length; i++) {
            if (minPrice > prices[i]) {
                minPrice = prices[i];
            }
            profit = Math.max(profit, prices[i] - minPrice);
        }
        return profit;

    }
}

i = 0, 1
j = 1, 2, 3
profit = 0;

