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
        
        let countArr= new Array(26).fill(0);

        for(let i=0;i<sLen;i++){
            countArr[s.charCodeAt(i)-97]++;
            countArr[t.charCodeAt(i)-97]--;
        }
        for(let num of countArr){
            if(num)
            return false;
        }
        
        return true;

    }
}
