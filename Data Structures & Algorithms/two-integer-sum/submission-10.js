class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let map = new Map(),len=nums.length;

        for(let i=0;i<len;i++){
            let diff = target - nums[i];
            if(map.has(diff)){
                return [i,map.get(diff)];
            }
            map.set(nums[i],i);
        }
        return [-1,-1];
    }
}
