
// import Array from "./Arrays/Sorting";
// import MergeSort from "./Arrays/mergeSort";
import QuickSort from "./Arrays/QuickSort";
// import Minimum_Size_Subarray_Sum from "./Arrays/Questions/prefixSum";


// //const Sort: Array = new Array();
// // const arr = bubble.BubbleSort([1,2,3,4,5]);
// // console.log(arr);

// // const arr = Sort.selectSort([1, 2, 6, 4, 5]);
// // console.log(arr);

// // const arr = Sort.insertionSort([1, 2, 6, 4,0]);
// // console.log(arr);

// // const merge: MergeSort = new MergeSort();
// // const data = merge.mergeSort([1, 2, 6, 4, 0,3]);
// // console.log(data)

//const q: QuickSort = new QuickSort();
// console.log(q.Quick([3,5,2,11,8,9,7,4]))

// console.log(Minimum_Size_Subarray_Sum([1, 2, 3, 1, 6], 9));

// *************************************************//
/*import LinkedList from "./LinkedList/LinkedList";

const list = new LinkedList<number>();
list.push(1);
list.push(2);
list.push(3);
list.push(4);
list.push(5);
list.get(list.head); 

*/

/*import StackList from "./Stack/StackList";
const stack: StackList<number> = new StackList<number>([], 5);
stack.push(1);
stack.push(2);
stack.push(3);
stack.push(4);
stack.push(4);
stack.push(4);
stack.push(4);
stack.push(4);*/

/*import LinearSearch from "./Arrays/Searching/LinearSearch";

let l: LinearSearch = new LinearSearch();
console.log(l.binarySearch([1,2,3,4,5,6,7,8,9], 15));
*/

import BinaryTreeNode from "./Tree/BinaryTree/BinaryTreeNod";
const tree: BinaryTreeNode<number> = new BinaryTreeNode<number>();
const root = tree.push([1, 2, 4, -1, -1, 5, -1, -1, 3, -1, 6, -1, -1]);
tree.preOrder(root);
// console.log(tree.getRoot());








