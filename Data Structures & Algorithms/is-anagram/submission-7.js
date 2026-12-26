class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let sLen = s.length, tLen = t.length;
        if (tLen !== sLen) {
            return false;
        }
        let obj1 = {}, obj2 = {};
        for (let ch of s) {
            if (!obj1[ch]) {
                obj1[ch] = 0;
            }
            obj1[ch]++;
        }
        for (let ch of t) {
            if (!obj2[ch]) {
                obj2[ch] = 0;
            }
            obj2[ch]++;
        }
        for (let ch of s) {
            if (obj1[ch]!=obj2[ch]) {
                return false;
            }
        }
        return true;

    }
}
