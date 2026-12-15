/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number}
 */
var maxLevelSum = function(root) {
    let lvlSum = 0;
    let maxSum = -Infinity;
    let lvl = [root];
    let res = 1;
    let lvlNum = 1;

    while(lvl.length>0){
        let nxtLvl = [];
        lvlSum = 0;
        for(const roots of lvl){
            lvlSum += roots.val
            if(roots.left){
                nxtLvl.push(roots.left);
            }
            if(roots.right){
                nxtLvl.push(roots.right);
            }
        }
        if(lvlSum>maxSum){
            maxSum = lvlSum;
            res = lvlNum;
        }
        lvlNum++;
        if(nxtLvl.length > 0 && lvlSum> maxSum){
            maxSum = lvlSum;
            res = lvlNum;
        }
        lvl = nxtLvl;
    }
    return res;
};