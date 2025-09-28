
function Minimum_Size_Subarray_Sum(arr: number[], target: number): number {
    let left = 0;
    let sum = 0;
    let minLength = Infinity;   
    for (let right = 0; right < arr.length; right++) {
        sum += arr[right];
        while (sum >= target) {
            minLength = Math.min(minLength, right - left + 1);
            console.log('lrft',left,minLength);
            
            sum -= arr[left];
            left++;
        }   
    }
    return minLength === Infinity ? 0 : minLength;
    
}
export default Minimum_Size_Subarray_Sum;
