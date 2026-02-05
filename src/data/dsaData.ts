export type Difficulty = 'easy' | 'medium' | 'hard';
export type Status = 'unsolved' | 'solved' | 'revise' | 'stuck';

export interface Question {
  id: string;
  title: string;
  difficulty: Difficulty;
  url: string;
}

export interface Pattern {
  id: string;
  name: string;
  questions: Question[];
}

function generateId(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function parseDifficulty(text: string): Difficulty {
  const lower = text.toLowerCase();
  if (lower.includes('easy')) return 'easy';
  if (lower.includes('hard')) return 'hard';
  return 'medium';
}

export const dsaData: Pattern[] = [
  {
    id: 'two-pointers',
    name: 'Two Pointers',
    questions: [
      { id: 'pair-with-target-sum', title: 'Pair with Target Sum', difficulty: 'easy', url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' },
      { id: 'rearrange-0-and-1', title: 'Rearrange 0 and 1', difficulty: 'easy', url: 'https://www.geeksforgeeks.org/problems/segregate-0s-and-1s5106/1' },
      { id: 'remove-duplicates', title: 'Remove Duplicates', difficulty: 'easy', url: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/' },
      { id: 'squaring-sorted-array', title: 'Squaring a Sorted Array', difficulty: 'easy', url: 'https://leetcode.com/problems/squares-of-a-sorted-array/' },
      { id: 'triplet-sum-zero', title: 'Triplet Sum to Zero', difficulty: 'medium', url: 'https://leetcode.com/problems/3sum/' },
      { id: 'triplet-sum-close-target', title: 'Triplet Sum Close to Target', difficulty: 'medium', url: 'https://leetcode.com/problems/3sum-closest/' },
      { id: 'triplets-smaller-sum', title: 'Triplets with Smaller Sum', difficulty: 'medium', url: 'https://www.geeksforgeeks.org/problems/count-triplets-with-sum-smaller-than-x5549/1' },
      { id: 'subarrays-product-less-target', title: 'Subarrays with Product Less than a Target', difficulty: 'medium', url: 'https://leetcode.com/problems/subarray-product-less-than-k/' },
      { id: 'dutch-national-flag', title: 'Dutch National Flag Problem', difficulty: 'medium', url: 'https://leetcode.com/problems/sort-colors/' },
      { id: 'quadruple-sum-target', title: 'Quadruple Sum to Target', difficulty: 'medium', url: 'https://leetcode.com/problems/4sum/' },
      { id: 'comparing-strings-backspaces', title: 'Comparing Strings containing Backspaces', difficulty: 'medium', url: 'https://leetcode.com/problems/backspace-string-compare/' },
      { id: 'minimum-window-sort', title: 'Minimum Window Sort', difficulty: 'medium', url: 'https://leetcode.com/problems/shortest-unsorted-continuous-subarray/' },
    ]
  },
  {
    id: 'fast-slow-pointers',
    name: 'Fast & Slow Pointers',
    questions: [
      { id: 'linkedlist-cycle', title: 'LinkedList Cycle', difficulty: 'easy', url: 'https://leetcode.com/problems/linked-list-cycle/' },
      { id: 'start-linkedlist-cycle', title: 'Start of LinkedList Cycle', difficulty: 'medium', url: 'https://leetcode.com/problems/linked-list-cycle-ii/' },
      { id: 'happy-number', title: 'Happy Number', difficulty: 'medium', url: 'https://leetcode.com/problems/happy-number/' },
      { id: 'find-duplicate-number', title: 'Find Duplicate Number', difficulty: 'medium', url: 'https://leetcode.com/problems/find-the-duplicate-number/' },
      { id: 'middle-linkedlist', title: 'Middle of the LinkedList', difficulty: 'easy', url: 'https://leetcode.com/problems/middle-of-the-linked-list/' },
      { id: 'palindrome-linkedlist', title: 'Palindrome LinkedList', difficulty: 'medium', url: 'https://leetcode.com/problems/palindrome-linked-list/' },
      { id: 'rearrange-linkedlist', title: 'Rearrange a LinkedList', difficulty: 'medium', url: 'https://leetcode.com/problems/reorder-list/' },
      { id: 'cycle-circular-array', title: 'Cycle in a Circular Array', difficulty: 'hard', url: 'https://leetcode.com/problems/circular-array-loop/' },
    ]
  },
  {
    id: 'sliding-window',
    name: 'Sliding Window',
    questions: [
      { id: 'max-sum-subarray-size-k', title: 'Maximum Sum Subarray of Size K', difficulty: 'easy', url: 'https://www.geeksforgeeks.org/problems/max-sum-subarray-of-size-k5313/1' },
      { id: 'smallest-subarray-given-sum', title: 'Smallest Subarray with a given sum', difficulty: 'easy', url: 'https://leetcode.com/problems/minimum-size-subarray-sum/' },
      { id: 'longest-substring-k-distinct', title: 'Longest Substring with K Distinct Characters', difficulty: 'medium', url: 'https://www.geeksforgeeks.org/problems/longest-k-unique-characters-substring0853/1' },
      { id: 'fruits-into-baskets', title: 'Fruits into Baskets', difficulty: 'medium', url: 'https://leetcode.com/problems/fruit-into-baskets/' },
      { id: 'no-repeat-substring', title: 'No-repeat Substring', difficulty: 'hard', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
      { id: 'longest-substring-same-letters-replacement', title: 'Longest Substring with Same Letters after Replacement', difficulty: 'hard', url: 'https://leetcode.com/problems/longest-repeating-character-replacement/' },
      { id: 'longest-subarray-ones-replacement', title: 'Longest Subarray with Ones after Replacement', difficulty: 'hard', url: 'https://leetcode.com/problems/max-consecutive-ones-iii/' },
      { id: 'minimum-window-substring', title: 'Minimum Window Substring', difficulty: 'hard', url: 'https://leetcode.com/problems/minimum-window-substring/' },
      { id: 'permutation-in-string', title: 'Permutation in a String', difficulty: 'hard', url: 'https://leetcode.com/problems/permutation-in-string/' },
      { id: 'string-anagrams', title: 'String Anagrams', difficulty: 'hard', url: 'https://leetcode.com/problems/find-all-anagrams-in-a-string/' },
      { id: 'words-concatenation', title: 'Words Concatenation', difficulty: 'hard', url: 'https://leetcode.com/problems/substring-with-concatenation-of-all-words/' },
    ]
  },
  {
    id: 'kadane-pattern',
    name: 'Kadane Pattern',
    questions: [
      { id: 'maximum-subarray-sum', title: 'Maximum Subarray Sum', difficulty: 'medium', url: 'https://leetcode.com/problems/maximum-subarray/' },
      { id: 'minimum-subarray-sum', title: 'Minimum Subarray Sum', difficulty: 'medium', url: 'https://www.geeksforgeeks.org/problems/smallest-sum-contiguous-subarray/1' },
      { id: 'maximum-product-subarray', title: 'Maximum Product Subarray', difficulty: 'medium', url: 'https://leetcode.com/problems/maximum-product-subarray/' },
      { id: 'max-subarray-sum-one-deletion', title: 'Maximum Subarray Sum with One Deletion', difficulty: 'medium', url: 'https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/' },
      { id: 'max-absolute-sum-subarray', title: 'Maximum Absolute Sum of Any Subarray', difficulty: 'medium', url: 'https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/' },
      { id: 'max-sum-circular-array', title: 'Maximum Sum in Circular Array', difficulty: 'medium', url: 'https://leetcode.com/problems/maximum-sum-circular-subarray/' },
    ]
  },
  {
    id: 'prefix-sum',
    name: 'Prefix Sum',
    questions: [
      { id: 'subarray-sum-equals-k', title: 'Subarray Sum Equals K', difficulty: 'easy', url: 'https://leetcode.com/problems/subarray-sum-equals-k/' },
      { id: 'find-pivot-index', title: 'Find Pivot Index', difficulty: 'easy', url: 'https://leetcode.com/problems/find-pivot-index/' },
      { id: 'subarray-sums-divisible-k', title: 'Subarray Sums Divisible By K', difficulty: 'medium', url: 'https://leetcode.com/problems/subarray-sums-divisible-by-k/' },
      { id: 'contiguous-array', title: 'Contiguous Array', difficulty: 'medium', url: 'https://leetcode.com/problems/contiguous-array/' },
      { id: 'shortest-subarray-sum-at-least-k', title: 'Shortest Subarray With Sum at Least K', difficulty: 'hard', url: 'https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/' },
      { id: 'count-range-sum', title: 'Count Range Sum', difficulty: 'hard', url: 'https://leetcode.com/problems/count-of-range-sum/' },
    ]
  },
  {
    id: 'merge-intervals',
    name: 'Merge Intervals',
    questions: [
      { id: 'merge-intervals', title: 'Merge Intervals', difficulty: 'medium', url: 'https://leetcode.com/problems/merge-intervals/' },
      { id: 'insert-interval', title: 'Insert Interval', difficulty: 'medium', url: 'https://leetcode.com/problems/insert-interval/' },
      { id: 'intervals-intersection', title: 'Intervals Intersection', difficulty: 'medium', url: 'https://leetcode.com/problems/interval-list-intersections/' },
      { id: 'overlapping-intervals', title: 'Overlapping Intervals', difficulty: 'medium', url: 'https://www.geeksforgeeks.org/check-if-any-two-intervals-overlap-among-a-given-set-of-intervals/' },
      { id: 'minimum-meeting-rooms', title: 'Minimum Meeting Rooms', difficulty: 'hard', url: 'https://www.geeksforgeeks.org/problems/attend-all-meetings-ii/1' },
      { id: 'maximum-cpu-load', title: 'Maximum CPU Load', difficulty: 'hard', url: 'https://www.geeksforgeeks.org/maximum-cpu-load-from-the-given-list-of-jobs/' },
      { id: 'employee-free-time', title: 'Employee Free Time', difficulty: 'hard', url: 'https://www.codertrain.co/employee-free-time' },
    ]
  },
  {
    id: 'cyclic-sort',
    name: 'Cyclic Sort',
    questions: [
      { id: 'cyclic-sort', title: 'Cyclic Sort', difficulty: 'easy', url: 'https://www.geeksforgeeks.org/sort-an-array-which-contain-1-to-n-values-in-on-using-cycle-sort/' },
      { id: 'find-missing-number', title: 'Find the Missing Number', difficulty: 'easy', url: 'https://leetcode.com/problems/missing-number/' },
      { id: 'find-all-missing-numbers', title: 'Find all Missing Numbers', difficulty: 'easy', url: 'https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/' },
      { id: 'find-duplicate-number-cyclic', title: 'Find the Duplicate Number', difficulty: 'easy', url: 'https://leetcode.com/problems/find-the-duplicate-number/' },
      { id: 'find-all-duplicate-numbers', title: 'Find all Duplicate Numbers', difficulty: 'easy', url: 'https://leetcode.com/problems/find-all-duplicates-in-an-array/' },
      { id: 'find-corrupt-pair', title: 'Find the Corrupt Pair', difficulty: 'easy', url: 'https://thecodingsimplified.com/find-currupt-pair/' },
      { id: 'smallest-missing-positive', title: 'Find the Smallest Missing Positive Number', difficulty: 'medium', url: 'https://leetcode.com/problems/first-missing-positive/' },
      { id: 'first-k-missing-positive', title: 'Find the First K Missing Positive Numbers', difficulty: 'hard', url: 'https://thecodingsimplified.com/find-the-first-k-missing-positive-number/' },
    ]
  },
  {
    id: 'in-place-reversal-linkedlist',
    name: 'In-place Reversal of LinkedList',
    questions: [
      { id: 'reverse-linkedlist', title: 'Reverse a LinkedList', difficulty: 'easy', url: 'https://leetcode.com/problems/reverse-linked-list/' },
      { id: 'reverse-sublist', title: 'Reverse a Sub-list', difficulty: 'medium', url: 'https://leetcode.com/problems/reverse-linked-list-ii/' },
      { id: 'reverse-list-pairs', title: 'Reverse List in Pairs', difficulty: 'medium', url: 'https://leetcode.com/problems/swap-nodes-in-pairs/' },
      { id: 'reverse-k-element-sublist', title: 'Reverse every K-element Sub-list', difficulty: 'hard', url: 'https://leetcode.com/problems/reverse-nodes-in-k-group/' },
      { id: 'reverse-nodes-even-length', title: 'Reverse nodes in EVEN Length groups', difficulty: 'hard', url: 'https://leetcode.com/problems/reverse-nodes-in-even-length-groups/' },
      { id: 'rotate-linkedlist', title: 'Rotate a LinkedList', difficulty: 'medium', url: 'https://leetcode.com/problems/rotate-list/' },
    ]
  },
  {
    id: 'stack',
    name: 'Stack',
    questions: [
      { id: 'remove-adjacent-duplicates', title: 'Remove Adjacent Duplicates', difficulty: 'easy', url: 'https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/' },
      { id: 'balanced-parentheses', title: 'Balanced Parentheses', difficulty: 'easy', url: 'https://leetcode.com/problems/valid-parentheses/' },
      { id: 'next-greater-element', title: 'Next Greater Element', difficulty: 'easy', url: 'https://leetcode.com/problems/next-greater-element-ii/' },
      { id: 'daily-temperatures', title: 'Daily Temperatures', difficulty: 'easy', url: 'https://leetcode.com/problems/daily-temperatures/' },
      { id: 'remove-nodes-linkedlist', title: 'Remove Nodes From Linked List', difficulty: 'easy', url: 'https://leetcode.com/problems/remove-nodes-from-linked-list/' },
      { id: 'remove-adjacent-duplicates-ii', title: 'Remove All Adjacent Duplicates in String II', difficulty: 'medium', url: 'https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/' },
      { id: 'simplify-path', title: 'Simplify Path', difficulty: 'medium', url: 'https://leetcode.com/problems/simplify-path/' },
      { id: 'remove-k-digits', title: 'Remove K Digits', difficulty: 'hard', url: 'https://leetcode.com/problems/remove-k-digits/' },
    ]
  },
  {
    id: 'hash-maps',
    name: 'Hash Maps',
    questions: [
      { id: 'first-non-repeating-char', title: 'First Non-repeating Character', difficulty: 'easy', url: 'https://leetcode.com/problems/first-unique-character-in-a-string/' },
      { id: 'max-number-balloons', title: 'Maximum Number of Balloons', difficulty: 'easy', url: 'https://leetcode.com/problems/maximum-number-of-balloons/' },
      { id: 'longest-palindrome', title: 'Longest Palindrome', difficulty: 'easy', url: 'https://leetcode.com/problems/longest-palindrome/' },
      { id: 'ransom-note', title: 'Ransom Note', difficulty: 'easy', url: 'https://leetcode.com/problems/ransom-note/' },
    ]
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    questions: [
      { id: 'binary-search-basic', title: 'Binary Search Basic', difficulty: 'easy', url: 'https://leetcode.com/problems/binary-search/' },
      { id: 'upper-bound-ceiling', title: 'Upper Bound / Ceiling', difficulty: 'easy', url: 'https://www.geeksforgeeks.org/problems/ceil-in-a-sorted-array/1' },
      { id: 'first-last-position', title: 'First and Last Position', difficulty: 'medium', url: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/' },
      { id: 'count-occurrences', title: 'Count Number of Occurrences', difficulty: 'easy', url: 'https://www.geeksforgeeks.org/problems/number-of-occurrence2259/1' },
      { id: 'search-infinite-sorted-array', title: 'Search in Infinite Sorted Array', difficulty: 'medium', url: 'https://www.geeksforgeeks.org/find-position-element-sorted-array-infinite-numbers/' },
      { id: 'peak-index-mountain', title: 'Peak Index in Mountain', difficulty: 'easy', url: 'https://leetcode.com/problems/peak-index-in-a-mountain-array/' },
      { id: 'find-peak-element', title: 'Find Peak Element', difficulty: 'medium', url: 'https://leetcode.com/problems/find-peak-element/' },
      { id: 'find-min-rotated-sorted', title: 'Find Minimum in Rotated Sorted Array', difficulty: 'medium', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
      { id: 'number-rotations-sorted', title: 'Find Number of Rotations', difficulty: 'medium', url: 'https://www.geeksforgeeks.org/problems/rotation4723/1' },
      { id: 'search-rotated-sorted', title: 'Search in Rotated Sorted Array', difficulty: 'medium', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
      { id: 'koko-eating-bananas', title: 'Koko Eating Bananas', difficulty: 'medium', url: 'https://leetcode.com/problems/koko-eating-bananas/' },
      { id: 'min-days-make-bouquets', title: 'Min Days to Make M Bouquets', difficulty: 'medium', url: 'https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/' },
      { id: 'aggressive-cows', title: 'Aggressive Cows', difficulty: 'hard', url: 'https://www.geeksforgeeks.org/problems/aggressive-cows/1' },
      { id: 'max-candies-k-children', title: 'Max Candies to K Children', difficulty: 'medium', url: 'https://leetcode.com/problems/maximum-candies-allocated-to-k-children/' },
      { id: 'capacity-ship-packages', title: 'Capacity to Ship Packages', difficulty: 'medium', url: 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/' },
      { id: 'book-allocation', title: 'Book Allocation Problem', difficulty: 'hard', url: 'https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1' },
      { id: 'split-array-largest-sum', title: 'Split Array Largest Sum', difficulty: 'hard', url: 'https://leetcode.com/problems/split-array-largest-sum/' },
      { id: 'search-2d-matrix', title: 'Search 2D Matrix', difficulty: 'medium', url: 'https://leetcode.com/problems/search-a-2d-matrix/' },
      { id: 'search-2d-matrix-ii', title: 'Search 2D Matrix II', difficulty: 'hard', url: 'https://leetcode.com/problems/search-a-2d-matrix-ii/' },
      { id: 'kth-smallest-sorted-matrix', title: 'Kth Smallest in Sorted Matrix', difficulty: 'medium', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/' },
      { id: 'kth-smallest-multiplication', title: 'Kth Smallest in Multiplication Table', difficulty: 'hard', url: 'https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/' },
      { id: 'median-two-sorted-arrays', title: 'Median of Two Sorted Arrays', difficulty: 'hard', url: 'https://leetcode.com/problems/median-of-two-sorted-arrays/' },
    ]
  },
  {
    id: 'heap-kth',
    name: 'Heap - Kth Element',
    questions: [
      { id: 'kth-smallest', title: 'Kth Smallest Element', difficulty: 'medium', url: 'https://www.geeksforgeeks.org/problems/kth-smallest-element5635/1' },
      { id: 'kth-largest', title: 'Kth Largest Element', difficulty: 'medium', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
      { id: 'top-k-frequent-elements', title: 'Top K Frequent Elements', difficulty: 'medium', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
      { id: 'top-k-frequent-words', title: 'Top K Frequent Words', difficulty: 'medium', url: 'https://leetcode.com/problems/top-k-frequent-words/' },
    ]
  },
  {
    id: 'heap-k-closest',
    name: 'Heap - K Closest',
    questions: [
      { id: 'k-closest-points-origin', title: 'K Closest Points to Origin', difficulty: 'medium', url: 'https://leetcode.com/problems/k-closest-points-to-origin/' },
      { id: 'find-k-closest-elements', title: 'Find K Closest Elements', difficulty: 'medium', url: 'https://leetcode.com/problems/find-k-closest-elements/' },
      { id: 'kth-weakest-row-matrix', title: 'Kth Weakest Row in Matrix', difficulty: 'easy', url: 'https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/' },
    ]
  },
  {
    id: 'heap-as-pointer',
    name: 'Heap as Pointer',
    questions: [
      { id: 'merge-k-sorted-lists', title: 'Merge K Sorted Lists', difficulty: 'hard', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
      { id: 'kth-smallest-sorted-matrix-heap', title: 'Kth Smallest in Sorted Matrix', difficulty: 'medium', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/' },
    ]
  },
  {
    id: 'greedy-heap',
    name: 'Greedy + Heap',
    questions: [
      { id: 'last-stone-weight', title: 'Last Stone Weight', difficulty: 'easy', url: 'https://leetcode.com/problems/last-stone-weight/' },
      { id: 'cpu-task-scheduler', title: 'CPU Task Scheduler', difficulty: 'medium', url: 'https://leetcode.com/problems/task-scheduler/' },
      { id: 'reorganize-string', title: 'Reorganize String', difficulty: 'medium', url: 'https://leetcode.com/problems/reorganize-string/' },
      { id: 'min-refueling-stops', title: 'Min Number of Refueling Stops', difficulty: 'hard', url: 'https://leetcode.com/problems/minimum-number-of-refueling-stops/' },
      { id: 'ipo', title: 'IPO', difficulty: 'hard', url: 'https://leetcode.com/problems/ipo/' },
      { id: 'course-scheduler-3', title: 'Course Scheduler III', difficulty: 'hard', url: 'https://leetcode.com/problems/course-schedule-iii/' },
    ]
  },
  {
    id: 'two-heaps',
    name: 'Two Heaps',
    questions: [
      { id: 'find-median-data-stream', title: 'Find Median in Data Stream', difficulty: 'hard', url: 'https://leetcode.com/problems/find-median-from-data-stream/' },
      { id: 'sliding-window-median', title: 'Sliding Window Median', difficulty: 'hard', url: 'https://leetcode.com/problems/sliding-window-median/' },
    ]
  },
  {
    id: 'graph-traversal-bfs',
    name: 'Graph Traversal: Breadth First Search (BFS)',
    questions: [
      { id: 'find-path-in-graph', title: 'Find if Path Exists in Graph', difficulty: 'easy', url: 'https://leetcode.com/problems/find-if-path-exists-in-graph/' },
      { id: 'number-of-provinces', title: 'Number of Provinces', difficulty: 'medium', url: 'https://leetcode.com/problems/number-of-provinces/' },
      { id: 'min-vertices-reach-all-nodes', title: 'Minimum Number of Vertices to Reach All Nodes', difficulty: 'medium', url: 'https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/' },
    ]
  },
  {
    id: 'island-matrix-traversal',
    name: 'Island (Matrix traversal)',
    questions: [
      { id: 'number-of-islands', title: 'Number of Islands', difficulty: 'easy', url: 'https://leetcode.com/problems/number-of-islands/' },
      { id: 'biggest-island', title: 'Biggest Island', difficulty: 'easy', url: '' },
      { id: 'flood-fill', title: 'Flood Fill', difficulty: 'easy', url: 'https://leetcode.com/problems/flood-fill/' },
      { id: 'number-closed-islands', title: 'Number of Closed Islands', difficulty: 'easy', url: 'https://leetcode.com/problems/number-of-closed-islands/' },
      { id: 'island-challenge-1', title: 'Problem Challenge 1', difficulty: 'easy', url: '' },
      { id: 'island-challenge-2', title: 'Problem Challenge 2', difficulty: 'medium', url: '' },
      { id: 'island-challenge-3', title: 'Problem Challenge 3', difficulty: 'medium', url: '' },
    ]
  },
  {
    id: 'subsets-pattern',
    name: 'Subsets',
    questions: [
      { id: 'subsets', title: 'Subsets', difficulty: 'easy', url: 'https://www.educative.io/courses/grokking-the-coding-interview/gx2OqlvEnWG' },
      { id: 'subsets-duplicates', title: 'Subsets With Duplicates', difficulty: 'easy', url: 'https://www.educative.io/courses/grokking-the-coding-interview/7npk3V3JQNr' },
      { id: 'permutations', title: 'Permutations', difficulty: 'medium', url: 'https://www.educative.io/courses/grokking-the-coding-interview/B8R83jyN3KY' },
      { id: 'string-permutations-case', title: 'String Permutations by changing case', difficulty: 'medium', url: '' },
      { id: 'balanced-parentheses-subset', title: 'Balanced Parentheses', difficulty: 'hard', url: '' },
      { id: 'unique-abbreviations', title: 'Unique Generalized Abbreviations', difficulty: 'hard', url: 'https://leetcode.com/problems/generalized-abbreviation/' },
    ]
  },
  {
    id: 'bitwise-xor',
    name: 'Bitwise XOR',
    questions: [
      { id: 'single-number', title: 'Single Number', difficulty: 'easy', url: '' },
      { id: 'two-single-numbers', title: 'Two Single Numbers', difficulty: 'medium', url: '' },
      { id: 'complement-base-10', title: 'Complement of Base 10 Number', difficulty: 'medium', url: '' },
      { id: 'flip-invert-image', title: 'Problem Challenge 1: Flip and Invert an Image', difficulty: 'hard', url: '' },
    ]
  },
  {
    id: 'greedy-algorithms',
    name: 'Greedy Algorithms',
    questions: [
      { id: 'valid-palindrome-ii', title: 'Valid Palindrome II', difficulty: 'easy', url: 'https://leetcode.com/problems/valid-palindrome-ii/' },
      { id: 'max-pair-chain', title: 'Maximum Length of Pair Chain', difficulty: 'medium', url: 'https://leetcode.com/problems/maximum-length-of-pair-chain/' },
      { id: 'min-add-parentheses', title: 'Minimum Add to Make Parentheses Valid', difficulty: 'medium', url: 'https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/' },
      { id: 'remove-duplicate-letters', title: 'Remove Duplicate Letters', difficulty: 'medium', url: 'https://leetcode.com/problems/remove-duplicate-letters/' },
      { id: 'largest-palindromic-number', title: 'Largest Palindromic Number', difficulty: 'medium', url: 'https://leetcode.com/problems/largest-palindromic-number/' },
      { id: 'removing-min-max-array', title: 'Removing Minimum and Maximum From Array', difficulty: 'medium', url: 'https://leetcode.com/problems/removing-minimum-and-maximum-from-array/' },
    ]
  },
  {
    id: 'zero-one-knapsack',
    name: '0/1 Knapsack (Dynamic Programming)',
    questions: [
      { id: 'zero-one-knapsack', title: '0/1 Knapsack', difficulty: 'medium', url: 'https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/' },
      { id: 'equal-subset-partition', title: 'Equal Subset Sum Partition', difficulty: 'medium', url: 'https://leetcode.com/problems/partition-equal-subset-sum/' },
      { id: 'subset-sum', title: 'Subset Sum', difficulty: 'medium', url: 'https://www.geeksforgeeks.org/subset-sum-problem-dp-25/' },
      { id: 'min-subset-diff', title: 'Minimum Subset Sum Difference', difficulty: 'hard', url: 'https://www.geeksforgeeks.org/partition-a-set-into-two-subsets-such-that-the-difference-of-subset-sums-is-minimum/' },
      { id: 'count-subset-sum', title: 'Problem Challenge 1: Count of Subset Sum', difficulty: 'hard', url: '' },
      { id: 'target-sum', title: 'Problem Challenge 2: Target Sum', difficulty: 'hard', url: '' },
    ]
  },
  {
    id: 'backtracking',
    name: 'Backtracking',
    questions: [
      { id: 'combination-sum', title: 'Combination Sum', difficulty: 'medium', url: 'https://leetcode.com/problems/combination-sum/' },
      { id: 'word-search', title: 'Word Search', difficulty: 'medium', url: 'https://leetcode.com/problems/word-search/' },
      { id: 'sudoku-solver', title: 'Sudoku Solver', difficulty: 'hard', url: 'https://leetcode.com/problems/sudoku-solver/' },
      { id: 'factor-combinations', title: 'Factor Combinations', difficulty: 'medium', url: 'https://leetcode.com/problems/factor-combinations/' },
      { id: 'split-max-unique-substrings', title: 'Split a String Into the Max Number of Unique Substrings', difficulty: 'medium', url: 'https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/' },
    ]
  },
  {
    id: 'trie',
    name: 'Trie',
    questions: [
      { id: 'implement-trie', title: 'Implement Trie (Prefix Tree)', difficulty: 'medium', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/' },
      { id: 'index-pairs-string', title: 'Index Pairs of a String', difficulty: 'easy', url: 'https://leetcode.com/problems/index-pairs-of-a-string/' },
      { id: 'add-search-words', title: 'Design Add and Search Words Data Structure', difficulty: 'medium', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/' },
      { id: 'extra-characters-string', title: 'Extra Characters in a String', difficulty: 'medium', url: 'https://leetcode.com/problems/extra-characters-in-a-string/' },
      { id: 'search-suggestions', title: 'Search Suggestions System', difficulty: 'medium', url: 'https://leetcode.com/problems/search-suggestions-system/' },
    ]
  },
  {
    id: 'topological-sort',
    name: 'Topological Sort (Graph)',
    questions: [
      { id: 'topological-sort', title: 'Topological Sort', difficulty: 'medium', url: 'https://www.youtube.com/watch?v=cIBFEhD77b4' },
      { id: 'tasks-scheduling', title: 'Tasks Scheduling', difficulty: 'medium', url: 'https://leetcode.com/problems/course-schedule/' },
      { id: 'tasks-scheduling-order', title: 'Tasks Scheduling Order', difficulty: 'medium', url: 'https://leetcode.com/problems/course-schedule/' },
      { id: 'all-tasks-orders', title: 'All Tasks Scheduling Orders', difficulty: 'hard', url: 'https://leetcode.com/problems/course-schedule-ii/' },
      { id: 'alien-dictionary', title: 'Alien Dictionary', difficulty: 'hard', url: 'https://leetcode.com/problems/alien-dictionary/' },
      { id: 'reconstruct-sequence', title: 'Problem Challenge 1: Reconstructing a Sequence', difficulty: 'hard', url: 'https://leetcode.com/problems/sequence-reconstruction/' },
      { id: 'min-height-trees', title: 'Problem Challenge 2: Minimum Height Trees', difficulty: 'hard', url: 'https://leetcode.com/problems/minimum-height-trees/' },
    ]
  },
  {
    id: 'union-find',
    name: 'Union Find',
    questions: [
      { id: 'redundant-connection', title: 'Redundant Connection', difficulty: 'medium', url: 'https://leetcode.com/problems/redundant-connection/' },
      { id: 'number-provinces-union', title: 'Number of Provinces', difficulty: 'medium', url: 'https://leetcode.com/problems/number-of-provinces/' },
      { id: 'graph-bipartite', title: 'Is Graph Bipartite?', difficulty: 'medium', url: 'https://leetcode.com/problems/is-graph-bipartite/' },
      { id: 'path-min-effort', title: 'Path With Minimum Effort', difficulty: 'medium', url: 'https://leetcode.com/problems/path-with-minimum-effort/' },
    ]
  },
  {
    id: 'ordered-set',
    name: 'Ordered Set',
    questions: [
      { id: 'merge-similar-items', title: 'Merge Similar Items', difficulty: 'easy', url: 'https://leetcode.com/problems/merge-similar-items/' },
      { id: 'pattern-132', title: '132 Pattern', difficulty: 'medium', url: 'https://leetcode.com/problems/132-pattern/' },
      { id: 'my-calendar-i', title: 'My Calendar I', difficulty: 'medium', url: 'https://leetcode.com/problems/my-calendar-i/' },
    ]
  },
];

// Helper to get total questions count
export const getTotalQuestions = (): number => {
  return dsaData.reduce((acc, pattern) => acc + pattern.questions.length, 0);
};

// Helper to get all question IDs
export const getAllQuestionIds = (): string[] => {
  return dsaData.flatMap(pattern => pattern.questions.map(q => q.id));
};
