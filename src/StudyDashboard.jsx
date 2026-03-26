import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';

// ============================================================
// SECTION: DATA & CONSTANTS
// ============================================================

// Total problems in the ranked list
const TOTAL_PROBLEMS = 110;

// Helper to compute synthetic frequency from rank
// rank 1 = most frequent (score ~100), rank 110 = least frequent (score ~0.9)
const rankToFrequency = (rank) =>
  parseFloat((((TOTAL_PROBLEMS - rank + 1) / TOTAL_PROBLEMS) * 100).toFixed(1));

const PROBLEM_CATEGORIES = [
  {
    name: "Arrays & Two Pointers",
    problems: [
      { id: "two-sum", rank: 1, name: "Two Sum", difficulty: "Easy", frequency: 100.0, pattern: "Hash Map", lc: "https://leetcode.com/problems/two-sum/", nc: "https://neetcode.io/problems/two-integer-sum" },
      { id: "trapping-rain-water", rank: 5, name: "Trapping Rain Water", difficulty: "Hard", frequency: 95.5, pattern: "Two Pointers", lc: "https://leetcode.com/problems/trapping-rain-water/", nc: "https://neetcode.io/problems/trapping-rain-water" },
      { id: "container-with-most-water", rank: 37, name: "Container With Most Water", difficulty: "Medium", frequency: 66.4, pattern: "Two Pointers", lc: "https://leetcode.com/problems/container-with-most-water/", nc: "https://neetcode.io/problems/max-water-container" },
      { id: "remove-duplicates-from-sorted-array", rank: 22, name: "Remove Duplicates from Sorted Array", difficulty: "Easy", frequency: 80.0, pattern: "Two Pointers In-place", lc: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/", nc: "https://neetcode.io/problems/remove-duplicates-from-sorted-array" },
      { id: "merge-intervals", rank: 27, name: "Merge Intervals", difficulty: "Medium", frequency: 75.5, pattern: "Sorting", lc: "https://leetcode.com/problems/merge-intervals/", nc: "https://neetcode.io/problems/merge-intervals" },
      { id: "merge-sorted-array", rank: 64, name: "Merge Sorted Array", difficulty: "Easy", frequency: 42.7, pattern: "Two Pointers", lc: "https://leetcode.com/problems/merge-sorted-array/", nc: "https://neetcode.io/problems/merge-sorted-array" },
      { id: "3sum", rank: 51, name: "3Sum", difficulty: "Medium", frequency: 54.5, pattern: "Two Pointers", lc: "https://leetcode.com/problems/3sum/", nc: "https://neetcode.io/problems/three-integer-sum" },
      { id: "4sum", rank: 52, name: "4Sum", difficulty: "Medium", frequency: 53.6, pattern: "Two Pointers", lc: "https://leetcode.com/problems/4sum/", nc: "https://neetcode.io/problems/four-sum" },
      { id: "remove-element", rank: 38, name: "Remove Element", difficulty: "Easy", frequency: 65.5, pattern: "Two Pointers In-place", lc: "https://leetcode.com/problems/remove-element/", nc: "https://neetcode.io/problems/remove-element" },
      { id: "sort-colors", rank: 61, name: "Sort Colors", difficulty: "Medium", frequency: 45.5, pattern: "Two Pointers", lc: "https://leetcode.com/problems/sort-colors/", nc: "https://neetcode.io/problems/sort-colors" },
      { id: "max-consecutive-ones", rank: 71, name: "Max Consecutive Ones", difficulty: "Easy", frequency: 36.4, pattern: "Sliding Window", lc: "https://leetcode.com/problems/max-consecutive-ones/", nc: "https://neetcode.io/problems/max-consecutive-ones" },
      { id: "product-of-array-except-self", rank: 83, name: "Product of Array Except Self", difficulty: "Medium", frequency: 25.5, pattern: "Prefix Sum", lc: "https://leetcode.com/problems/product-of-array-except-self/", nc: "https://neetcode.io/problems/products-of-array-discluding-self" },
      { id: "non-overlapping-intervals", rank: 92, name: "Non-overlapping Intervals", difficulty: "Medium", frequency: 17.3, pattern: "Greedy", lc: "https://leetcode.com/problems/non-overlapping-intervals/", nc: "https://neetcode.io/problems/non-overlapping-intervals" },
      { id: "reverse-pairs", rank: 89, name: "Reverse Pairs", difficulty: "Hard", frequency: 20.0, pattern: "Merge Sort", lc: "https://leetcode.com/problems/reverse-pairs/", nc: "https://neetcode.io/problems/reverse-pairs" },
      { id: "largest-submatrix-with-rearrangements", rank: 44, name: "Largest Submatrix With Rearrangements", difficulty: "Medium", frequency: 60.9, pattern: "Sorting", lc: "https://leetcode.com/problems/largest-submatrix-with-rearrangements/", nc: "https://neetcode.io/problems/largest-submatrix-with-rearrangements" },
      { id: "minimum-size-subarray-sum", rank: 78, name: "Minimum Size Subarray Sum", difficulty: "Medium", frequency: 30.0, pattern: "Sliding Window", lc: "https://leetcode.com/problems/minimum-size-subarray-sum/", nc: "https://neetcode.io/problems/minimum-size-subarray-sum" },
      { id: "asteroid-collision", rank: 104, name: "Asteroid Collision", difficulty: "Medium", frequency: 6.4, pattern: "Stack", lc: "https://leetcode.com/problems/asteroid-collision/", nc: "https://neetcode.io/problems/asteroid-collision" },
    ],
  },
  {
    name: "Hash Tables & Strings",
    problems: [
      { id: "longest-substring-without-repeating-characters", rank: 3, name: "Longest Substring Without Repeating Characters", difficulty: "Medium", frequency: 98.2, pattern: "Sliding Window", lc: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", nc: "https://neetcode.io/problems/longest-substring-without-duplicates" },
      { id: "subarray-sum-equals-k", rank: 15, name: "Subarray Sum Equals K", difficulty: "Medium", frequency: 86.4, pattern: "Prefix Sum + Hash Map", lc: "https://leetcode.com/problems/subarray-sum-equals-k/", nc: "https://neetcode.io/problems/subarray-sum-equals-k" },
      { id: "longest-consecutive-sequence", rank: 30, name: "Longest Consecutive Sequence", difficulty: "Medium", frequency: 72.7, pattern: "Hash Set", lc: "https://leetcode.com/problems/longest-consecutive-sequence/", nc: "https://neetcode.io/problems/longest-consecutive-sequence" },
      { id: "longest-palindromic-substring", rank: 20, name: "Longest Palindromic Substring", difficulty: "Medium", frequency: 82.7, pattern: "Expand Around Center", lc: "https://leetcode.com/problems/longest-palindromic-substring/", nc: "https://neetcode.io/problems/longest-palindromic-substring" },
      { id: "zigzag-conversion", rank: 21, name: "Zigzag Conversion", difficulty: "Medium", frequency: 81.8, pattern: "String Simulation", lc: "https://leetcode.com/problems/zigzag-conversion/", nc: "https://neetcode.io/problems/zigzag-conversion" },
      { id: "longest-common-prefix", rank: 23, name: "Longest Common Prefix", difficulty: "Easy", frequency: 80.9, pattern: "String Traversal", lc: "https://leetcode.com/problems/longest-common-prefix/", nc: "https://neetcode.io/problems/longest-common-prefix" },
      { id: "letter-combinations-of-a-phone-number", rank: 24, name: "Letter Combinations of a Phone Number", difficulty: "Medium", frequency: 80.0, pattern: "Backtracking", lc: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/", nc: "https://neetcode.io/problems/letter-combinations-of-a-phone-number" },
      { id: "find-index-of-first-occurrence-in-a-string", rank: 25, name: "Find the Index of the First Occurrence in a String", difficulty: "Easy", frequency: 79.1, pattern: "Two Pointers / KMP", lc: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/", nc: "https://neetcode.io/problems/find-the-index-of-the-first-occurrence-in-a-string" },
      { id: "group-anagrams", rank: 26, name: "Group Anagrams", difficulty: "Medium", frequency: 76.4, pattern: "Hash Map", lc: "https://leetcode.com/problems/group-anagrams/", nc: "https://neetcode.io/problems/anagram-groups" },
      { id: "length-of-last-word", rank: 29, name: "Length of Last Word", difficulty: "Easy", frequency: 73.6, pattern: "String Traversal", lc: "https://leetcode.com/problems/length-of-last-word/", nc: "https://neetcode.io/problems/length-of-last-word" },
      { id: "reorganize-string", rank: 17, name: "Reorganize String", difficulty: "Medium", frequency: 84.5, pattern: "Greedy + Heap", lc: "https://leetcode.com/problems/reorganize-string/", nc: "https://neetcode.io/problems/reorganize-string" },
      { id: "concatenation-of-array", rank: 19, name: "Concatenation of Array", difficulty: "Easy", frequency: 83.6, pattern: "Array", lc: "https://leetcode.com/problems/concatenation-of-array/", nc: "https://neetcode.io/problems/concatenation-of-array" },
      { id: "generate-parentheses", rank: 39, name: "Generate Parentheses", difficulty: "Medium", frequency: 64.5, pattern: "Backtracking", lc: "https://leetcode.com/problems/generate-parentheses/", nc: "https://neetcode.io/problems/generate-parentheses" },
      { id: "valid-parenthesis-string", rank: 73, name: "Valid Parenthesis String", difficulty: "Medium", frequency: 34.5, pattern: "Greedy", lc: "https://leetcode.com/problems/valid-parenthesis-string/", nc: "https://neetcode.io/problems/valid-parenthesis-string" },
      { id: "longest-repeating-character-replacement", rank: 93, name: "Longest Repeating Character Replacement", difficulty: "Medium", frequency: 16.4, pattern: "Sliding Window", lc: "https://leetcode.com/problems/longest-repeating-character-replacement/", nc: "https://neetcode.io/problems/permutation-string" },
      { id: "duplicate-emails", rank: 76, name: "Duplicate Emails", difficulty: "Easy", frequency: 32.7, pattern: "Hash Map", lc: "https://leetcode.com/problems/duplicate-emails/", nc: "https://neetcode.io/problems/duplicate-emails" },
      { id: "find-resultant-array-after-removing-anagrams", rank: 107, name: "Find Resultant Array After Removing Anagrams", difficulty: "Easy", frequency: 3.6, pattern: "Hash Map", lc: "https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/", nc: "https://neetcode.io/problems/find-resultant-array-after-removing-anagrams" },
      { id: "largest-odd-number-in-string", rank: 109, name: "Largest Odd Number in String", difficulty: "Easy", frequency: 1.8, pattern: "String Traversal", lc: "https://leetcode.com/problems/largest-odd-number-in-string/", nc: "https://neetcode.io/problems/largest-odd-number-in-string" },
      { id: "merge-strings-alternately", rank: 106, name: "Merge Strings Alternately", difficulty: "Easy", frequency: 4.5, pattern: "Two Pointers", lc: "https://leetcode.com/problems/merge-strings-alternately/", nc: "https://neetcode.io/problems/merge-strings-alternately" },
      { id: "subarrays-with-k-different-integers", rank: 97, name: "Subarrays with K Different Integers", difficulty: "Hard", frequency: 12.7, pattern: "Sliding Window", lc: "https://leetcode.com/problems/subarrays-with-k-different-integers/", nc: "https://neetcode.io/problems/subarrays-with-k-different-integers" },
    ],
  },
  {
    name: "Dynamic Programming",
    problems: [
      { id: "best-time-to-buy-and-sell-stock", rank: 11, name: "Best Time to Buy and Sell Stock", difficulty: "Easy", frequency: 90.9, pattern: "Greedy / DP", lc: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", nc: "https://neetcode.io/problems/buy-and-sell-crypto" },
      { id: "best-time-to-buy-and-sell-stock-ii", rank: 69, name: "Best Time to Buy and Sell Stock II", difficulty: "Medium", frequency: 38.2, pattern: "Greedy", lc: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/", nc: "https://neetcode.io/problems/buy-and-sell-crypto-ii" },
      { id: "climbing-stairs", rank: 60, name: "Climbing Stairs", difficulty: "Easy", frequency: 46.4, pattern: "Fibonacci DP", lc: "https://leetcode.com/problems/climbing-stairs/", nc: "https://neetcode.io/problems/climbing-stairs" },
      { id: "word-break", rank: 68, name: "Word Break", difficulty: "Medium", frequency: 39.1, pattern: "Bottom-Up DP", lc: "https://leetcode.com/problems/word-break/", nc: "https://neetcode.io/problems/word-break" },
      { id: "word-break-ii", rank: 70, name: "Word Break II", difficulty: "Hard", frequency: 37.3, pattern: "Backtracking + DP", lc: "https://leetcode.com/problems/word-break-ii/", nc: "https://neetcode.io/problems/word-break-ii" },
      { id: "house-robber", rank: 77, name: "House Robber", difficulty: "Medium", frequency: 31.8, pattern: "1D DP", lc: "https://leetcode.com/problems/house-robber/", nc: "https://neetcode.io/problems/house-robber" },
      { id: "unique-paths-ii", rank: 53, name: "Unique Paths II", difficulty: "Medium", frequency: 52.7, pattern: "2D DP", lc: "https://leetcode.com/problems/unique-paths-ii/", nc: "https://neetcode.io/problems/unique-paths-ii" },
      { id: "jump-game-ii", rank: 57, name: "Jump Game II", difficulty: "Medium", frequency: 49.1, pattern: "Greedy", lc: "https://leetcode.com/problems/jump-game-ii/", nc: "https://neetcode.io/problems/jump-game-ii" },
      { id: "combination-sum", rank: 55, name: "Combination Sum", difficulty: "Medium", frequency: 50.9, pattern: "Backtracking", lc: "https://leetcode.com/problems/combination-sum/", nc: "https://neetcode.io/problems/combination-target-sum" },
      { id: "interleaving-string", rank: 65, name: "Interleaving String", difficulty: "Medium", frequency: 41.8, pattern: "DP", lc: "https://leetcode.com/problems/interleaving-string/", nc: "https://neetcode.io/problems/interleaving-string" },
      { id: "fibonacci-number", rank: 72, name: "Fibonacci Number", difficulty: "Easy", frequency: 35.5, pattern: "Fibonacci DP", lc: "https://leetcode.com/problems/fibonacci-number/", nc: "https://neetcode.io/problems/fibonacci-number" },
      { id: "partitioning-into-deci-binary", rank: 105, name: "Partitioning Into Min Number Of Deci-Binary Numbers", difficulty: "Medium", frequency: 5.5, pattern: "Greedy", lc: "https://leetcode.com/problems/partitioning-into-minimum-number-of-deci-binary-numbers/", nc: "https://neetcode.io/problems/partitioning-into-minimum-number-of-deci-binary-numbers" },
      { id: "sell-diminishing-valued-colored-balls", rank: 101, name: "Sell Diminishing-Valued Colored Balls", difficulty: "Medium", frequency: 9.1, pattern: "Greedy + Binary Search", lc: "https://leetcode.com/problems/sell-diminishing-valued-colored-balls/", nc: "https://neetcode.io/problems/sell-diminishing-valued-colored-balls" },
      { id: "longest-arithmetic-sequence", rank: 47, name: "Longest Arithmetic Sequence After Changing At Most One Element", difficulty: "Medium", frequency: 58.2, pattern: "DP", lc: "https://leetcode.com/problems/longest-arithmetic-subsequence-of-given-difference/", nc: "https://neetcode.io/problems/longest-arithmetic-subsequence" },
      { id: "find-all-possible-stable-binary-arrays-ii", rank: 110, name: "Find All Possible Stable Binary Arrays II", difficulty: "Hard", frequency: 0.9, pattern: "DP", lc: "https://leetcode.com/problems/find-all-possible-stable-binary-arrays-ii/", nc: "https://neetcode.io/problems/find-all-possible-stable-binary-arrays-ii" },
      { id: "minimum-number-of-days-to-make-m-bouquets", rank: 103, name: "Minimum Number of Days to Make m Bouquets", difficulty: "Medium", frequency: 7.3, pattern: "Binary Search on Answer", lc: "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/", nc: "https://neetcode.io/problems/minimum-number-of-days-to-make-m-bouquets" },
      { id: "minimum-number-of-groups", rank: 108, name: "Minimum Number of Groups to Create a Valid Assignment", difficulty: "Medium", frequency: 2.7, pattern: "Greedy", lc: "https://leetcode.com/problems/minimum-number-of-groups-to-create-a-valid-assignment/", nc: "https://neetcode.io/problems/minimum-number-of-groups-to-create-a-valid-assignment" },
    ],
  },
  {
    name: "Linked Lists",
    problems: [
      { id: "add-two-numbers", rank: 2, name: "Add Two Numbers", difficulty: "Medium", frequency: 99.1, pattern: "Linked List Traversal", lc: "https://leetcode.com/problems/add-two-numbers/", nc: "https://neetcode.io/problems/add-two-numbers" },
      { id: "lru-cache", rank: 4, name: "LRU Cache", difficulty: "Medium", frequency: 96.4, pattern: "Doubly Linked List + Hash Map", lc: "https://leetcode.com/problems/lru-cache/", nc: "https://neetcode.io/problems/lru-cache" },
      { id: "merge-k-sorted-lists", rank: 9, name: "Merge k Sorted Lists", difficulty: "Hard", frequency: 92.7, pattern: "Heap / Divide & Conquer", lc: "https://leetcode.com/problems/merge-k-sorted-lists/", nc: "https://neetcode.io/problems/merge-k-sorted-linked-lists" },
      { id: "merge-two-sorted-lists", rank: 16, name: "Merge Two Sorted Lists", difficulty: "Easy", frequency: 85.5, pattern: "Two Pointer Merge", lc: "https://leetcode.com/problems/merge-two-sorted-lists/", nc: "https://neetcode.io/problems/merge-two-sorted-linked-lists" },
      { id: "copy-list-with-random-pointer", rank: 42, name: "Copy List with Random Pointer", difficulty: "Medium", frequency: 62.7, pattern: "Hash Map", lc: "https://leetcode.com/problems/copy-list-with-random-pointer/", nc: "https://neetcode.io/problems/copy-linked-list-with-random-pointer" },
      { id: "linked-list-cycle", rank: 71, name: "Linked List Cycle", difficulty: "Easy", frequency: 36.4, pattern: "Fast & Slow Pointers", lc: "https://leetcode.com/problems/linked-list-cycle/", nc: "https://neetcode.io/problems/linked-list-cycle-detection" },
      { id: "linked-list-cycle-ii", rank: 72, name: "Linked List Cycle II", difficulty: "Medium", frequency: 35.5, pattern: "Fast & Slow Pointers", lc: "https://leetcode.com/problems/linked-list-cycle-ii/", nc: "https://neetcode.io/problems/linked-list-cycle-detection" },
      { id: "reorder-list", rank: 73, name: "Reorder List", difficulty: "Medium", frequency: 34.5, pattern: "Fast & Slow Pointers", lc: "https://leetcode.com/problems/reorder-list/", nc: "https://neetcode.io/problems/reorder-linked-list" },
      { id: "palindrome-linked-list", rank: 80, name: "Palindrome Linked List", difficulty: "Easy", frequency: 27.3, pattern: "Fast & Slow Pointers", lc: "https://leetcode.com/problems/palindrome-linked-list/", nc: "https://neetcode.io/problems/linked-list-cycle-detection" },
      { id: "remove-nth-node-from-end-of-list", rank: 54, name: "Remove Nth Node From End of List", difficulty: "Medium", frequency: 51.8, pattern: "Fast & Slow Pointers", lc: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", nc: "https://neetcode.io/problems/remove-node-from-end-of-linked-list" },
      { id: "combine-two-tables", rank: 75, name: "Combine Two Tables", difficulty: "Easy", frequency: 33.6, pattern: "Hash Map / Join", lc: "https://leetcode.com/problems/combine-two-tables/", nc: "https://neetcode.io/problems/combine-two-tables" },
      { id: "second-highest-salary", rank: 76, name: "Second Highest Salary", difficulty: "Medium", frequency: 32.7, pattern: "Sorting / SQL", lc: "https://leetcode.com/problems/second-highest-salary/", nc: "https://neetcode.io/problems/second-highest-salary" },
    ],
  },
  {
    name: "Trees & Graphs",
    problems: [
      { id: "lowest-common-ancestor-of-a-binary-tree", rank: 8, name: "Lowest Common Ancestor of a Binary Tree", difficulty: "Medium", frequency: 93.6, pattern: "DFS", lc: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", nc: "https://neetcode.io/problems/lowest-common-ancestor-in-binary-search-tree" },
      { id: "number-of-islands", rank: 12, name: "Number of Islands", difficulty: "Medium", frequency: 90.0, pattern: "DFS / BFS Flood Fill", lc: "https://leetcode.com/problems/number-of-islands/", nc: "https://neetcode.io/problems/count-number-of-islands" },
      { id: "single-number", rank: 13, name: "Single Number", difficulty: "Easy", frequency: 89.1, pattern: "Bit Manipulation", lc: "https://leetcode.com/problems/single-number/", nc: "https://neetcode.io/problems/single-number" },
      { id: "rotting-oranges", rank: 18, name: "Rotting Oranges", difficulty: "Medium", frequency: 83.6, pattern: "Multi-source BFS", lc: "https://leetcode.com/problems/rotting-oranges/", nc: "https://neetcode.io/problems/rotting-fruit" },
      { id: "binary-tree-right-side-view", rank: 31, name: "Binary Tree Right Side View", difficulty: "Medium", frequency: 71.8, pattern: "BFS Level Order", lc: "https://leetcode.com/problems/binary-tree-right-side-view/", nc: "https://neetcode.io/problems/binary-tree-right-side-view" },
      { id: "find-median-from-data-stream", rank: 33, name: "Find Median from Data Stream", difficulty: "Hard", frequency: 70.0, pattern: "Two Heaps", lc: "https://leetcode.com/problems/find-median-from-data-stream/", nc: "https://neetcode.io/problems/find-median-in-a-data-stream" },
      { id: "word-search", rank: 43, name: "Word Search", difficulty: "Medium", frequency: 61.8, pattern: "Backtracking / DFS", lc: "https://leetcode.com/problems/word-search/", nc: "https://neetcode.io/problems/search-for-word" },
      { id: "same-tree", rank: 41, name: "Same Tree", difficulty: "Easy", frequency: 63.6, pattern: "DFS", lc: "https://leetcode.com/problems/same-tree/", nc: "https://neetcode.io/problems/same-binary-tree" },
      { id: "course-schedule", rank: 42, name: "Course Schedule", difficulty: "Medium", frequency: 62.7, pattern: "Topological Sort", lc: "https://leetcode.com/problems/course-schedule/", nc: "https://neetcode.io/problems/course-schedule" },
      { id: "diameter-of-binary-tree", rank: 72, name: "Diameter of Binary Tree", difficulty: "Easy", frequency: 35.5, pattern: "DFS", lc: "https://leetcode.com/problems/diameter-of-binary-tree/", nc: "https://neetcode.io/problems/binary-tree-diameter" },
      { id: "course-schedule-ii", rank: 79, name: "Course Schedule II", difficulty: "Medium", frequency: 28.2, pattern: "Topological Sort", lc: "https://leetcode.com/problems/course-schedule-ii/", nc: "https://neetcode.io/problems/course-schedule-ii" },
      { id: "kth-largest-element-in-an-array", rank: 81, name: "Kth Largest Element in an Array", difficulty: "Medium", frequency: 26.4, pattern: "Heap / Priority Queue", lc: "https://leetcode.com/problems/kth-largest-element-in-an-array/", nc: "https://neetcode.io/problems/kth-largest-integer-in-a-stream" },
      { id: "detect-cycles-in-2d-grid", rank: 100, name: "Detect Cycles in 2D Grid", difficulty: "Medium", frequency: 10.0, pattern: "DFS / BFS", lc: "https://leetcode.com/problems/detect-cycles-in-2d-grid/", nc: "https://neetcode.io/problems/detect-cycles-in-2d-grid" },
      { id: "vertical-order-traversal-of-a-binary-tree", rank: 96, name: "Vertical Order Traversal of a Binary Tree", difficulty: "Hard", frequency: 13.6, pattern: "BFS + Sorting", lc: "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/", nc: "https://neetcode.io/problems/vertical-order-traversal-of-a-binary-tree" },
      { id: "amount-of-time-for-binary-tree-to-be-infected", rank: 108, name: "Amount of Time for Binary Tree to Be Infected", difficulty: "Medium", frequency: 2.7, pattern: "BFS", lc: "https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/", nc: "https://neetcode.io/problems/amount-of-time-for-binary-tree-to-be-infected" },
      { id: "construct-bst-from-preorder-traversal", rank: 99, name: "Construct Binary Search Tree from Preorder Traversal", difficulty: "Medium", frequency: 10.9, pattern: "BST Construction", lc: "https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/", nc: "https://neetcode.io/problems/construct-binary-search-tree-from-preorder-traversal" },
      { id: "shortest-path-in-binary-matrix", rank: 99, name: "Shortest Path in Binary Matrix", difficulty: "Medium", frequency: 10.9, pattern: "BFS Shortest Path", lc: "https://leetcode.com/problems/shortest-path-in-binary-matrix/", nc: "https://neetcode.io/problems/shortest-path-in-binary-matrix" },
    ],
  },
  {
    name: "Binary Search",
    problems: [
      { id: "median-of-two-sorted-arrays", rank: 6, name: "Median of Two Sorted Arrays", difficulty: "Hard", frequency: 95.5, pattern: "Binary Search on Partition", lc: "https://leetcode.com/problems/median-of-two-sorted-arrays/", nc: "https://neetcode.io/problems/median-of-two-sorted-arrays" },
      { id: "palindrome-number", rank: 7, name: "Palindrome Number", difficulty: "Easy", frequency: 94.5, pattern: "Math", lc: "https://leetcode.com/problems/palindrome-number/", nc: "https://neetcode.io/problems/is-palindrome" },
      { id: "peak-index-in-a-mountain-array", rank: 32, name: "Peak Index in a Mountain Array", difficulty: "Medium", frequency: 70.9, pattern: "Binary Search", lc: "https://leetcode.com/problems/peak-index-in-a-mountain-array/", nc: "https://neetcode.io/problems/peak-index-in-a-mountain-array" },
      { id: "search-in-rotated-sorted-array", rank: 40, name: "Search in Rotated Sorted Array", difficulty: "Medium", frequency: 63.6, pattern: "Modified Binary Search", lc: "https://leetcode.com/problems/search-in-rotated-sorted-array/", nc: "https://neetcode.io/problems/find-target-in-rotated-sorted-array" },
      { id: "search-insert-position", rank: 45, name: "Search Insert Position", difficulty: "Easy", frequency: 60.0, pattern: "Binary Search", lc: "https://leetcode.com/problems/search-insert-position/", nc: "https://neetcode.io/problems/search-insert-position" },
      { id: "find-peak-element", rank: 74, name: "Find Peak Element", difficulty: "Medium", frequency: 33.6, pattern: "Binary Search", lc: "https://leetcode.com/problems/find-peak-element/", nc: "https://neetcode.io/problems/find-peak-element" },
      { id: "capacity-to-ship-packages-within-d-days", rank: 73, name: "Capacity to Ship Packages Within D Days", difficulty: "Medium", frequency: 34.5, pattern: "Binary Search on Answer", lc: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/", nc: "https://neetcode.io/problems/capacity-to-ship-packages-within-d-days" },
      { id: "split-array-largest-sum", rank: 86, name: "Split Array Largest Sum", difficulty: "Hard", frequency: 22.7, pattern: "Binary Search on Answer", lc: "https://leetcode.com/problems/split-array-largest-sum/", nc: "https://neetcode.io/problems/split-array-largest-sum" },
      { id: "sqrtx", rank: 59, name: "Sqrt(x)", difficulty: "Easy", frequency: 47.3, pattern: "Binary Search", lc: "https://leetcode.com/problems/sqrtx/", nc: "https://neetcode.io/problems/sqrtx" },
      { id: "koko-eating-bananas", rank: 96, name: "Koko Eating Bananas", difficulty: "Medium", frequency: 13.6, pattern: "Binary Search on Answer", lc: "https://leetcode.com/problems/koko-eating-bananas/", nc: "https://neetcode.io/problems/eating-bananas" },
      { id: "kth-missing-positive-number", rank: 100, name: "Kth Missing Positive Number", difficulty: "Easy", frequency: 10.0, pattern: "Binary Search", lc: "https://leetcode.com/problems/kth-missing-positive-number/", nc: "https://neetcode.io/problems/kth-missing-positive-number" },
      { id: "two-sum-iv-input-is-a-bst", rank: 91, name: "Two Sum IV - Input is a BST", difficulty: "Easy", frequency: 18.2, pattern: "DFS + Hash Set", lc: "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/", nc: "https://neetcode.io/problems/two-sum-iv-input-is-a-bst" },
      { id: "missing-number-in-arithmetic-progression", rank: 99, name: "Missing Number in Arithmetic Progression", difficulty: "Easy", frequency: 10.9, pattern: "Math", lc: "https://leetcode.com/problems/missing-number-in-arithmetic-progression/", nc: "https://neetcode.io/problems/missing-number" },
    ],
  },
  {
    name: "Stack & Monotonic",
    problems: [
      { id: "valid-parentheses", rank: 36, name: "Valid Parentheses", difficulty: "Easy", frequency: 67.3, pattern: "Stack", lc: "https://leetcode.com/problems/valid-parentheses/", nc: "https://neetcode.io/problems/validate-parentheses" },
      { id: "sliding-window-maximum", rank: 32, name: "Sliding Window Maximum", difficulty: "Hard", frequency: 70.9, pattern: "Monotonic Deque", lc: "https://leetcode.com/problems/sliding-window-maximum/", nc: "https://neetcode.io/problems/sliding-window-maximum" },
      { id: "132-pattern", rank: 84, name: "132 Pattern", difficulty: "Medium", frequency: 24.5, pattern: "Monotonic Stack", lc: "https://leetcode.com/problems/132-pattern/", nc: "https://neetcode.io/problems/132-pattern" },
      { id: "min-stack", rank: 74, name: "Min Stack", difficulty: "Medium", frequency: 33.6, pattern: "Stack Design", lc: "https://leetcode.com/problems/min-stack/", nc: "https://neetcode.io/problems/minimum-stack" },
      { id: "remove-k-digits", rank: 87, name: "Remove K Digits", difficulty: "Medium", frequency: 21.8, pattern: "Monotonic Stack", lc: "https://leetcode.com/problems/remove-k-digits/", nc: "https://neetcode.io/problems/remove-k-digits" },
      { id: "sum-of-subarray-minimums", rank: 95, name: "Sum of Subarray Minimums", difficulty: "Medium", frequency: 14.5, pattern: "Monotonic Stack", lc: "https://leetcode.com/problems/sum-of-subarray-minimums/", nc: "https://neetcode.io/problems/sum-of-subarray-minimums" },
      { id: "largest-submatrix-rearrangements", rank: 44, name: "Largest Submatrix With Rearrangements", difficulty: "Medium", frequency: 60.9, pattern: "Sorting", lc: "https://leetcode.com/problems/largest-submatrix-with-rearrangements/", nc: "https://neetcode.io/problems/largest-submatrix-with-rearrangements" },
    ],
  },
  {
    name: "Math & Simulation",
    problems: [
      { id: "reverse-integer", rank: 48, name: "Reverse Integer", difficulty: "Medium", frequency: 57.3, pattern: "Math / Overflow", lc: "https://leetcode.com/problems/reverse-integer/", nc: "https://neetcode.io/problems/reverse-integer" },
      { id: "roman-to-integer", rank: 49, name: "Roman to Integer", difficulty: "Easy", frequency: 56.4, pattern: "Greedy Mapping", lc: "https://leetcode.com/problems/roman-to-integer/", nc: "https://neetcode.io/problems/roman-to-integer" },
      { id: "next-permutation", rank: 56, name: "Next Permutation", difficulty: "Medium", frequency: 50.0, pattern: "Two Pointers", lc: "https://leetcode.com/problems/next-permutation/", nc: "https://neetcode.io/problems/next-permutation" },
      { id: "rotate-image", rank: 58, name: "Rotate Image", difficulty: "Medium", frequency: 48.2, pattern: "Matrix Rotation", lc: "https://leetcode.com/problems/rotate-image/", nc: "https://neetcode.io/problems/rotate-matrix" },
      { id: "subsets", rank: 62, name: "Subsets", difficulty: "Medium", frequency: 44.5, pattern: "Backtracking", lc: "https://leetcode.com/problems/subsets/", nc: "https://neetcode.io/problems/subsets" },
      { id: "valid-sudoku", rank: 46, name: "Valid Sudoku", difficulty: "Medium", frequency: 59.1, pattern: "Hash Set Validation", lc: "https://leetcode.com/problems/valid-sudoku/", nc: "https://neetcode.io/problems/valid-sudoku" },
      { id: "first-missing-positive", rank: 40, name: "First Missing Positive", difficulty: "Hard", frequency: 63.6, pattern: "Array Index Mapping", lc: "https://leetcode.com/problems/first-missing-positive/", nc: "https://neetcode.io/problems/first-missing-positive" },
      { id: "maximum-subarray", rank: 43, name: "Maximum Subarray", difficulty: "Medium", frequency: 61.8, pattern: "Kadane's Algorithm", lc: "https://leetcode.com/problems/maximum-subarray/", nc: "https://neetcode.io/problems/maximum-subarray" },
      { id: "power-of-two", rank: 82, name: "Power of Two", difficulty: "Easy", frequency: 26.4, pattern: "Bit Manipulation", lc: "https://leetcode.com/problems/power-of-two/", nc: "https://neetcode.io/problems/power-of-two" },
      { id: "reverse-string", rank: 85, name: "Reverse String", difficulty: "Easy", frequency: 23.6, pattern: "Two Pointers", lc: "https://leetcode.com/problems/reverse-string/", nc: "https://neetcode.io/problems/reverse-string" },
      { id: "gas-station", rank: 66, name: "Gas Station", difficulty: "Medium", frequency: 40.9, pattern: "Greedy", lc: "https://leetcode.com/problems/gas-station/", nc: "https://neetcode.io/problems/gas-station" },
      { id: "recover-binary-search-tree", rank: 67, name: "Recover Binary Search Tree", difficulty: "Medium", frequency: 40.0, pattern: "DFS / Morris Traversal", lc: "https://leetcode.com/problems/recover-binary-search-tree/", nc: "https://neetcode.io/problems/recover-binary-search-tree" },
      { id: "alien-dictionary", rank: 84, name: "Alien Dictionary", difficulty: "Hard", frequency: 24.5, pattern: "Topological Sort", lc: "https://leetcode.com/problems/alien-dictionary/", nc: "https://neetcode.io/problems/foreign-dictionary" },
      { id: "add-strings", rank: 88, name: "Add Strings", difficulty: "Easy", frequency: 21.8, pattern: "Two Pointers", lc: "https://leetcode.com/problems/add-strings/", nc: "https://neetcode.io/problems/add-strings" },
      { id: "is-subsequence", rank: 87, name: "Is Subsequence", difficulty: "Easy", frequency: 21.8, pattern: "Two Pointers", lc: "https://leetcode.com/problems/is-subsequence/", nc: "https://neetcode.io/problems/is-subsequence" },
      { id: "find-duplicate-number", rank: 86, name: "Find the Duplicate Number", difficulty: "Medium", frequency: 22.7, pattern: "Fast & Slow Pointers", lc: "https://leetcode.com/problems/find-the-duplicate-number/", nc: "https://neetcode.io/problems/find-duplicate-integer" },
      { id: "contains-duplicate", rank: 82, name: "Contains Duplicate", difficulty: "Easy", frequency: 26.4, pattern: "Hash Set", lc: "https://leetcode.com/problems/contains-duplicate/", nc: "https://neetcode.io/problems/duplicate-integer" },
      { id: "product-except-self", rank: 83, name: "Product of Array Except Self", difficulty: "Medium", frequency: 25.5, pattern: "Prefix Sum", lc: "https://leetcode.com/problems/product-of-array-except-self/", nc: "https://neetcode.io/problems/products-of-array-discluding-self" },
      { id: "design-tic-tac-toe", rank: 87, name: "Design Tic-Tac-Toe", difficulty: "Medium", frequency: 21.8, pattern: "Hash Map / Matrix", lc: "https://leetcode.com/problems/design-tic-tac-toe/", nc: "https://neetcode.io/problems/design-tic-tac-toe" },
      { id: "serialize-and-deserialize-binary-tree", rank: 85, name: "Serialize and Deserialize Binary Tree", difficulty: "Hard", frequency: 23.6, pattern: "BFS / DFS", lc: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", nc: "https://neetcode.io/problems/serialize-and-deserialize-binary-tree" },
      { id: "median-employee-salary", rank: 90, name: "Median Employee Salary", difficulty: "Hard", frequency: 19.1, pattern: "Sorting", lc: "https://leetcode.com/problems/median-employee-salary/", nc: "https://neetcode.io/problems/median-employee-salary" },
      { id: "find-customer-referee", rank: 91, name: "Find Customer Referee", difficulty: "Easy", frequency: 18.2, pattern: "Hash Map / SQL", lc: "https://leetcode.com/problems/find-customer-referee/", nc: "https://neetcode.io/problems/find-customer-referee" },
      { id: "two-sum-iv-bst", rank: 92, name: "Two Sum IV - Input is a BST", difficulty: "Easy", frequency: 17.3, pattern: "DFS + Hash Set", lc: "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/", nc: "https://neetcode.io/problems/two-sum-iv-input-is-a-bst" },
    ],
  },
  {
    name: "Scheduling & Intervals",
    problems: [
      { id: "fruit-into-baskets", rank: 35, name: "Fruit Into Baskets", difficulty: "Medium", frequency: 68.2, pattern: "Sliding Window", lc: "https://leetcode.com/problems/fruit-into-baskets/", nc: "https://neetcode.io/problems/fruits-into-baskets" },
      { id: "fancy-sequence", rank: 44, name: "Fancy Sequence", difficulty: "Hard", frequency: 60.9, pattern: "Math / Lazy Propagation", lc: "https://leetcode.com/problems/fancy-sequence/", nc: "https://neetcode.io/problems/fancy-sequence" },
      { id: "maximum-number-of-events-that-can-be-attended", rank: 94, name: "Maximum Number of Events That Can Be Attended", difficulty: "Medium", frequency: 15.5, pattern: "Greedy + Heap", lc: "https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/", nc: "https://neetcode.io/problems/maximum-number-of-events-that-can-be-attended" },
      { id: "satisfiability-of-equality-equations", rank: 98, name: "Satisfiability of Equality Equations", difficulty: "Medium", frequency: 11.8, pattern: "Union Find", lc: "https://leetcode.com/problems/satisfiability-of-equality-equations/", nc: "https://neetcode.io/problems/satisfiability-of-equality-equations" },
      { id: "concatenation-of-consecutive-binary-numbers", rank: 102, name: "Concatenation of Consecutive Binary Numbers", difficulty: "Medium", frequency: 8.2, pattern: "Bit Manipulation", lc: "https://leetcode.com/problems/concatenation-of-consecutive-binary-numbers/", nc: "https://neetcode.io/problems/concatenation-of-consecutive-binary-numbers" },
      { id: "max-consecutive-ones-iii", rank: 97, name: "Max Consecutive Ones III", difficulty: "Medium", frequency: 12.7, pattern: "Sliding Window", lc: "https://leetcode.com/problems/max-consecutive-ones-iii/", nc: "https://neetcode.io/problems/longest-subarray-with-ones-after-replacement" },
      { id: "first-unique-number", rank: 103, name: "First Unique Number", difficulty: "Medium", frequency: 7.3, pattern: "Queue + Hash Map", lc: "https://leetcode.com/problems/first-unique-number/", nc: "https://neetcode.io/problems/first-unique-number" },
      { id: "minimum-seconds-to-make-mountain-heights-equal", rank: 110, name: "Minimum Number of Seconds to Make Mountain Heights Equal", difficulty: "Medium", frequency: 0.9, pattern: "Binary Search on Answer", lc: "https://leetcode.com/problems/minimum-number-of-seconds-to-equalize-a-cylindrical-grid/", nc: "https://neetcode.io/problems/minimum-number-of-seconds-to-equalize-a-cylindrical-grid" },
    ],
  },
];

const SCHEDULE = [
  {
    day: 1,
    focus: "Hash Map & Frequency Patterns",
    concept: "Hash maps are the single most useful interview tool. Every problem here reduces to: store something, look it up in O(1). Master this before anything else.",
    problems: ["two-sum", "subarray-sum-equals-k", "group-anagrams", "longest-consecutive-sequence"],
  },
  {
    day: 2,
    focus: "Sliding Window & Two Pointers",
    concept: "These two patterns solve nearly every subarray/substring problem. Sliding window = expand right, shrink left when constraint breaks. Two pointers = one at each end, move inward.",
    problems: ["longest-substring-without-repeating-characters", "trapping-rain-water", "container-with-most-water", "3sum"],
  },
  {
    day: 3,
    focus: "Linked Lists & Cache Design",
    concept: "LRU Cache is one of Amazon's most-asked design problems. Understand why doubly linked list + hash map gives O(1) for every operation.",
    problems: ["lru-cache", "add-two-numbers", "merge-k-sorted-lists", "merge-two-sorted-lists"],
  },
  {
    day: 4,
    focus: "Trees, BFS & Graph Traversal",
    concept: "DFS and BFS share the same skeleton — swap recursion/stack for a queue. Number of Islands is the canonical graph template. LCA is the canonical tree template.",
    problems: ["lowest-common-ancestor-of-a-binary-tree", "number-of-islands", "rotting-oranges", "course-schedule"],
  },
  {
    day: 5,
    focus: "Dynamic Programming",
    concept: "DP = define what dp[i] means, write the recurrence, handle base cases. Always start with recursion + memoization, then convert to bottom-up tabulation.",
    problems: ["best-time-to-buy-and-sell-stock", "longest-palindromic-substring", "word-break", "house-robber"],
  },
  {
    day: 6,
    focus: "Binary Search & Heaps",
    concept: "Binary search isn't just for sorted arrays — binary search on the answer space solves many optimization problems. Heaps give you top-K or median in O(log n).",
    problems: ["median-of-two-sorted-arrays", "find-median-from-data-stream", "search-in-rotated-sorted-array", "capacity-to-ship-packages-within-d-days"],
  },
  {
    day: 7,
    focus: "Mock Interview Day",
    concept: "Treat this exactly like a real interview. Set a 35-minute timer per problem, think out loud, and use the REACT framework from start to finish.",
    problems: [],
  },
];

const REACT_FRAMEWORK = [
  { letter: "R", word: "Read", desc: "Restate the problem, clarify constraints and edge cases out loud" },
  { letter: "E", word: "Example", desc: "Walk through 2–3 examples by hand including edge cases" },
  { letter: "A", word: "Approach", desc: "Verbalize brute force then optimize, state time/space complexity before coding" },
  { letter: "C", word: "Code", desc: "Write clean code while narrating; use descriptive variable names" },
  { letter: "T", word: "Test", desc: "Trace examples manually, check empty input / single element / duplicates" },
];

const CARL_FRAMEWORK = [
  { letter: "C", word: "Context", desc: "Set the scene in 1–2 sentences" },
  { letter: "A", word: "Action", desc: 'What YOU specifically did — use "I" not "we", be concrete about decisions' },
  { letter: "R", word: "Result", desc: "Measurable outcome, quantify where possible" },
  { letter: "L", word: "Learnings", desc: "What would you do differently? Growth mindset." },
];

const LEADERSHIP_PRINCIPLES = [
  { name: "Customer Obsession", tip: "Leaders start with the customer and work backwards. Use stories where you identified an unmet customer need, went beyond basic requirements, or prevented customer harm even at personal cost. Show data on customer impact." },
  { name: "Ownership", tip: "Think and act like an owner — don't say 'that's not my job.' Share a story where you took responsibility beyond your role, flagged a problem you didn't cause, or delivered something end-to-end without being told to." },
  { name: "Invent and Simplify", tip: "Describe a time you came up with a simpler solution or built something novel. Emphasize that you looked externally for inspiration and reduced complexity rather than adding layers." },
  { name: "Are Right, A Lot", tip: "Show strong judgment and good instincts. Share a story where you made a difficult call with incomplete data, were proven right, or admitted you were wrong and updated your view quickly based on evidence." },
  { name: "Learn and Be Curious", tip: "Describe self-directed learning — a technology or skill you picked up outside work, a mistake that taught you something lasting, or how you proactively researched a domain before being asked." },
  { name: "Hire and Develop the Best", tip: "Share experiences mentoring, coaching, or raising the bar. Describe how you identified a high-potential teammate, gave hard feedback that helped them grow, or built a stronger team through your influence." },
  { name: "Insist on Highest Standards", tip: "Use a story where you pushed back on a subpar solution, re-did work that didn't meet the bar, or held the line on quality when there was pressure to ship fast. Be specific about what 'high standard' meant in that context." },
  { name: "Think Big", tip: "Share a time you proposed or executed a vision beyond immediate scope — a feature that unlocked a new use case, a system redesign with long-term payoff, or a bold bet you made a case for." },
  { name: "Bias for Action", tip: "Describe a situation where speed mattered and you acted decisively with incomplete information. Show calculated risk-taking and clarify that you can reverse decisions when wrong." },
  { name: "Frugality", tip: "Share a story about doing more with less — building a solution with minimal resources, avoiding unnecessary tooling, or finding cost savings. Emphasize ingenuity over budget." },
  { name: "Earn Trust", tip: "Use an example where you were transparent about a mistake, delivered hard feedback diplomatically, or built credibility with skeptical stakeholders through honest communication." },
  { name: "Dive Deep", tip: "Show that you stay connected to the details. Describe debugging a tricky root-cause, analyzing data to challenge an assumption, or catching an error because you looked at the underlying numbers yourself." },
  { name: "Have Backbone; Disagree and Commit", tip: "Share a time you pushed back on a decision from leadership or peers, explained your reasoning clearly, and either changed the outcome or committed fully once overruled. Disagreement should be respectful and data-driven." },
  { name: "Deliver Results", tip: "Quantify your impact. Share a story where you hit a tough deadline, recovered a project that was off-track, or overcame blockers to ship. Use numbers: reduced latency by X%, delivered Y days ahead of schedule." },
  { name: "Strive to Be Earth's Best Employer", tip: "Discuss how you've created inclusive, safe, or empowering environments — advocating for a teammate, improving team processes, or making sure quieter voices were heard in decisions." },
  { name: "Success and Scale Bring Broad Responsibility", tip: "Describe considering second-order effects of your work — privacy, security, fairness, environmental impact, or community effects. Show awareness that engineering at scale has societal consequences." },
];

const STORAGE_KEY = "amazon_study_data";

// ============================================================
// SECTION: localStorage Utilities
// ============================================================

function buildInitialData(allProblems) {
  const problems = {};
  allProblems.forEach((p) => {
    problems[p.id] = { status: "Not Started", confidence: 0 };
  });
  return { problems, schedule: {} };
}

// Merges existing saved progress with any new problems — never overwrites saved data
function loadFromStorage(allProblems) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildInitialData(allProblems);
    const parsed = JSON.parse(raw);
    const problems = { ...parsed.problems };
    allProblems.forEach((p) => {
      if (!problems[p.id]) problems[p.id] = { status: "Not Started", confidence: 0 };
    });
    return { problems, schedule: parsed.schedule || {} };
  } catch {
    return buildInitialData(allProblems);
  }
}

function saveToStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage quota exceeded — silently ignore
  }
}

// ============================================================
// SECTION: Shared / Small Components
// ============================================================

function CircularProgress({ progress, size = 120, strokeWidth = 12 }) {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.min(Math.max(progress, 0), 1));
  const color = progress > 0.7 ? "#7D1535" : "#D9687A";

  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F9C9C9" strokeWidth={strokeWidth} />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 0.8s ease, stroke 0.4s ease" }}
      />
    </svg>
  );
}

function MiniRing({ progress, size = 48 }) {
  const sw = 5;
  const r = (size - sw) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.min(Math.max(progress, 0), 1));
  const color = progress > 0.7 ? "#7D1535" : "#D9687A";

  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F9C9C9" strokeWidth={sw} />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke={color} strokeWidth={sw}
        strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 0.5s ease" }}
      />
    </svg>
  );
}

function StarRating({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-0.5" role="group" aria-label="Confidence rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star} type="button"
          onClick={() => onChange(star === value ? 0 : star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A] rounded"
          aria-label={`${star} star`}
        >
          <svg className="w-4 h-4 transition-colors" fill={star <= (hovered || value) ? "#D9687A" : "#F9C9C9"} viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </button>
      ))}
    </div>
  );
}

function DifficultyBadge({ difficulty }) {
  const cls = { Easy: "text-[#7D1535] font-semibold", Medium: "text-[#D9687A] font-semibold", Hard: "bg-[#7D1535] text-[#FAF0EE] px-2 rounded-full" };
  const bg = { Easy: "bg-[#7D1535]/15", Medium: "bg-[#D9687A]/20", Hard: "" };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full ${bg[difficulty]} ${cls[difficulty]}`}>
      {difficulty}
    </span>
  );
}

function FrequencyBadge({ frequency }) {
  const isHigh = frequency >= 70;
  return (
    <span
      className="text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0"
      style={isHigh
        ? { color: '#7C1532', backgroundColor: 'rgba(124,21,50,0.12)' }
        : { color: '#D4697B', backgroundColor: 'rgba(212,105,123,0.12)' }
      }
    >
      {frequency}%
    </span>
  );
}

// ============================================================
// SECTION: Problems — ProblemRow
// ============================================================

const STATUS_BORDER = {
  "Not Started": "border-l-[#F9C9C9]",
  "In Progress": "border-l-[#D9687A]",
  Solved: "border-l-[#7D1535]",
};

function ProblemRow({ problem, data, onUpdateStatus, onUpdateConfidence, isHighlighted, showCategoryChip }) {
  const rowRef = useRef(null);
  const status = data?.status ?? "Not Started";
  const confidence = data?.confidence ?? 0;

  useEffect(() => {
    if (isHighlighted && rowRef.current) {
      rowRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [isHighlighted]);

  return (
    <div
      ref={rowRef}
      id={`problem-${problem.id}`}
      className={`flex flex-wrap items-center gap-2 px-3 py-2.5 rounded-lg border border-[#D9687A]/20 border-l-4 bg-[#FAF0EE] transition-all duration-300
        ${STATUS_BORDER[status]}
        ${isHighlighted ? "ring-2 ring-[#D9687A] ring-offset-1 bg-[#F9C9C9]/60" : "hover:bg-[#F9C9C9]/40"}`}
    >
      {/* Name */}
      <span className="flex-1 min-w-0 font-medium text-[#7D1535] text-sm leading-tight">
        {problem.name}
      </span>

      {/* Category chip — only in concept view */}
      {showCategoryChip && problem._category && (
        <span className="hidden sm:inline-flex text-[11px] px-2 py-0.5 rounded-full border border-[#D9687A]/25 text-[#D9687A]/70 font-medium flex-shrink-0">
          {problem._category}
        </span>
      )}

      {/* Difficulty + Frequency */}
      <DifficultyBadge difficulty={problem.difficulty} />
      <FrequencyBadge frequency={problem.frequency} />

      {/* Status */}
      <select
        value={status}
        onChange={(e) => onUpdateStatus(problem.id, e.target.value)}
        className="text-xs border border-[#D9687A]/30 rounded-md px-2 py-1 bg-[#FAF0EE] text-[#7D1535] focus:outline-none focus:ring-2 focus:ring-[#D9687A] cursor-pointer"
        aria-label="Problem status"
      >
        <option>Not Started</option>
        <option>In Progress</option>
        <option>Solved</option>
      </select>

      {/* Confidence stars — only when not "Not Started" */}
      {status !== "Not Started" && (
        <StarRating value={confidence} onChange={(v) => onUpdateConfidence(problem.id, v)} />
      )}

      {/* Links */}
      <div className="flex gap-1.5">
        <a
          href={problem.lc} target="_blank" rel="noopener noreferrer"
          className="text-xs px-2 py-1 bg-[#D9687A] text-[#FAF0EE] rounded hover:bg-[#7D1535] transition-colors font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D1535]"
          aria-label="Open on LeetCode"
        >LC</a>
        <a
          href={problem.nc} target="_blank" rel="noopener noreferrer"
          className="text-xs px-2 py-1 bg-[#D9687A] text-[#FAF0EE] rounded hover:bg-[#7D1535] transition-colors font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D1535]"
          aria-label="Open on NeetCode"
        >NC</a>
      </div>
    </div>
  );
}

// ============================================================
// SECTION: Problems — CategoryAccordion
// ============================================================

function CategoryAccordion({ category, problemData, onUpdateStatus, onUpdateConfidence, statusFilter, difficultyFilter, highlightedId, showCategoryChip, collapseSignal, expandSignal, sortMode = "concept" }) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (collapseSignal > 0) setOpen(false);
  }, [collapseSignal]);

  useEffect(() => {
    if (expandSignal > 0) setOpen(true);
  }, [expandSignal]);

  const filteredProblems = useMemo(() => {
    return category.problems
      .filter((p) => {
        const pData = problemData[p.id] ?? { status: "Not Started" };
        const sMatch = statusFilter === "All" || pData.status === statusFilter;
        const dMatch = difficultyFilter === "All" || p.difficulty === difficultyFilter;
        return sMatch && dMatch;
      })
      .sort((a, b) => {
        if (sortMode === "frequency") return b.frequency - a.frequency;
        // Sort by pattern alpha, then frequency desc within same pattern
        if (!showCategoryChip) {
          if (a.pattern < b.pattern) return -1;
          if (a.pattern > b.pattern) return 1;
        }
        return b.frequency - a.frequency;
      });
  }, [category.problems, problemData, statusFilter, difficultyFilter, showCategoryChip, sortMode]);

  const solved = useMemo(
    () => category.problems.filter((p) => problemData[p.id]?.status === "Solved").length,
    [category.problems, problemData]
  );
  const total = category.problems.length;
  const pct = total > 0 ? solved / total : 0;

  if (filteredProblems.length === 0 && (statusFilter !== "All" || difficultyFilter !== "All")) return null;

  return (
    <div className="mb-4 rounded-xl overflow-hidden border border-[#D9687A]/20 shadow-sm">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 bg-[#F9C9C9] hover:bg-[#F9C9C9]/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A]"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <span className="font-serif font-bold text-[#7D1535] text-base">{category.name}</span>
          <span className="text-xs text-[#D9687A] font-medium">{solved}/{total} solved</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-20 h-2 bg-[#FAF0EE] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${pct * 100}%`, backgroundColor: pct > 0.7 ? "#7D1535" : "#D9687A" }}
            />
          </div>
          <svg
            className={`w-4 h-4 text-[#D9687A] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {open && (
        <div className="p-3 space-y-2 bg-[#FAF0EE]">
          {filteredProblems.length > 0 ? (
            filteredProblems.map((p) => (
              <ProblemRow
                key={p.id}
                problem={p}
                data={problemData[p.id]}
                onUpdateStatus={onUpdateStatus}
                onUpdateConfidence={onUpdateConfidence}
                isHighlighted={highlightedId === p.id}
                showCategoryChip={showCategoryChip}
              />
            ))
          ) : (
            <p className="text-center text-sm text-[#D9687A]/60 py-4">No problems match the current filters.</p>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================
// SECTION: Problems — FrequencyListView
// ============================================================

const FREQ_SHORT_CAT = {
  "Arrays & Two Pointers": "Arrays",
  "Hash Tables & Strings": "Strings",
  "Dynamic Programming": "DP",
  "Linked Lists": "Linked Lists",
  "Trees & Graphs": "Graphs",
  "Binary Search": "Bin. Search",
  "Stack & Monotonic": "Stack",
  "Math & Simulation": "Math",
  "Scheduling & Intervals": "Intervals",
};
const DIFF_ORDER = { Hard: 0, Medium: 1, Easy: 2 };

function FrequencyListView({ studyData, onNavigate }) {
  const sortedProblems = useMemo(() => {
    const enriched = [];
    PROBLEM_CATEGORIES.forEach((cat) => {
      cat.problems.forEach((p) => enriched.push({ ...p, _category: cat.name }));
    });
    return enriched.sort((a, b) => {
      if (b.frequency !== a.frequency) return b.frequency - a.frequency;
      return (DIFF_ORDER[a.difficulty] ?? 2) - (DIFF_ORDER[b.difficulty] ?? 2);
    });
  }, []);

  return (
    <div>
      {/* Legend */}
      <div className="flex gap-3 mb-5 flex-wrap">
        <span
          className="flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full"
          style={{ color: '#7C1532', backgroundColor: 'rgba(124,21,50,0.12)' }}
        >
          <span className="w-2 h-2 rounded-full inline-block bg-[#7C1532]" />
          70%+ &nbsp;High Priority
        </span>
        <span
          className="flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full"
          style={{ color: '#D4697B', backgroundColor: 'rgba(212,105,123,0.12)' }}
        >
          <span className="w-2 h-2 rounded-full inline-block bg-[#D4697B]" />
          45–69% &nbsp;Medium Priority
        </span>
      </div>

      {/* List */}
      <div style={{ borderTop: '0.5px solid rgba(212,105,123,0.2)' }}>
        {sortedProblems.map((p, i) => {
          const data = studyData.problems[p.id] ?? { status: 'Not Started', confidence: 0 };
          const status = data.status;
          const isHigh = p.frequency >= 70;
          const isSolved = status === 'Solved';
          const isEven = i % 2 === 0;
          const rowBgClass = isSolved
            ? 'bg-[rgba(124,21,50,0.06)]'
            : isEven
            ? 'bg-[rgba(249,196,196,0.15)]'
            : '';
          const statusDotColor = status === 'Solved' ? '#7C1532' : status === 'In Progress' ? '#D4697B' : '#D9C4C4';

          return (
            <div
              key={p.id}
              className={`flex items-center gap-2 flex-wrap transition-colors hover:bg-[rgba(212,105,123,0.08)] ${rowBgClass}`}
              style={{ padding: '10px 14px', borderBottom: '0.5px solid rgba(212,105,123,0.2)' }}
            >
              {/* Rank */}
              <span className="flex-shrink-0 font-medium" style={{ minWidth: 32, fontSize: 12, color: 'rgba(212,105,123,0.6)' }}>
                #{i + 1}
              </span>

              {/* Freq bar */}
              <div className="flex-shrink-0 rounded overflow-hidden" style={{ width: 80, height: 4, backgroundColor: '#F9C4C4' }}>
                <div style={{ width: `${p.frequency}%`, height: '100%', backgroundColor: isHigh ? '#7C1532' : '#D4697B' }} />
              </div>

              {/* Freq % */}
              <span className="flex-shrink-0 font-medium" style={{ minWidth: 36, fontSize: 13, color: '#7C1532' }}>
                {p.frequency}%
              </span>

              {/* Problem name */}
              <button
                type="button"
                onClick={() => onNavigate(p.id)}
                className="flex-1 min-w-[120px] text-left font-medium text-[#7D1535] text-sm hover:underline focus:outline-none focus-visible:underline"
              >
                {p.name}
              </button>

              {/* Difficulty badge */}
              <DifficultyBadge difficulty={p.difficulty} />

              {/* Category chip */}
              <span
                className="flex-shrink-0 hidden sm:inline-block"
                style={{ backgroundColor: '#FAF6F2', color: '#D4697B', border: '0.5px solid #D4697B', borderRadius: 12, fontSize: 11, padding: '2px 8px' }}
              >
                {FREQ_SHORT_CAT[p._category] ?? p._category}
              </span>

              {/* Pattern chip */}
              <span
                className="flex-shrink-0 hidden md:inline-block"
                style={{ backgroundColor: 'rgba(124,21,50,0.08)', color: '#7C1532', border: '0.5px solid rgba(124,21,50,0.2)', borderRadius: 12, fontSize: 11, padding: '2px 8px' }}
              >
                {p.pattern}
              </span>

              {/* Status dot */}
              <span
                className="flex-shrink-0 inline-block rounded-full"
                style={{ width: 8, height: 8, backgroundColor: statusDotColor }}
              />

              {/* LC / NC */}
              <div className="flex gap-1.5 flex-shrink-0">
                <a href={p.lc} target="_blank" rel="noopener noreferrer"
                  className="text-xs px-2 py-1 bg-[#D9687A] text-[#FAF0EE] rounded hover:bg-[#7D1535] transition-colors font-medium">LC</a>
                <a href={p.nc} target="_blank" rel="noopener noreferrer"
                  className="text-xs px-2 py-1 bg-[#D9687A] text-[#FAF0EE] rounded hover:bg-[#7D1535] transition-colors font-medium">NC</a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
// SECTION: Problems — StatsBar + FilterBar + ProblemsSection
// ============================================================

function StatsBar({ stats, showingCount }) {
  const chips = [
    { label: "Total", value: stats.total },
    { label: "Solved", value: stats.solved },
    { label: "In Progress", value: stats.inProgress },
    { label: "Avg Confidence", value: stats.avgConfidence > 0 ? `${stats.avgConfidence.toFixed(1)}★` : "—" },
  ];
  if (showingCount !== undefined) chips.push({ label: "Showing", value: showingCount });
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      {chips.map((c) => (
        <div key={c.label} className="flex flex-col items-center px-4 py-2.5 bg-[#FAF0EE] border border-[#D9687A] rounded-xl min-w-[72px]">
          <span className="text-xl font-bold text-[#7D1535] leading-tight">{c.value}</span>
          <span className="text-xs text-[#D9687A]/80 mt-0.5">{c.label}</span>
        </div>
      ))}
    </div>
  );
}

function FilterBar({ statusFilter, setStatusFilter, difficultyFilter, setDifficultyFilter }) {
  const statuses = ["All", "Not Started", "In Progress", "Solved"];
  const diffs = ["All", "Easy", "Medium", "Hard"];
  const btn = (active) =>
    `px-2.5 py-1 rounded-full text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A] ${
      active ? "bg-[#D9687A] text-[#FAF0EE]" : "bg-[#F9C9C9] text-[#7D1535] hover:bg-[#D9687A]/20"
    }`;
  return (
    <div className="flex flex-wrap gap-4 mb-6">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs font-semibold text-[#D9687A]/70 uppercase tracking-wider">Status</span>
        {statuses.map((s) => (
          <button key={s} onClick={() => setStatusFilter(s)} className={btn(statusFilter === s)}>{s}</button>
        ))}
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs font-semibold text-[#D9687A]/70 uppercase tracking-wider">Difficulty</span>
        {diffs.map((d) => (
          <button key={d} onClick={() => setDifficultyFilter(d)} className={btn(difficultyFilter === d)}>{d}</button>
        ))}
      </div>
    </div>
  );
}

function ProblemsSection({ studyData, stats, onUpdateStatus, onUpdateConfidence, highlightedProblem }) {
  const [statusFilter, setStatusFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [viewMode, setViewMode] = useState("category"); // "category" | "concept"
  const [collapseSignal, setCollapseSignal] = useState(0);
  const [expandSignal, setExpandSignal] = useState(0);
  const [allCollapsed, setAllCollapsed] = useState(false);
  const [sortMode, setSortMode] = useState("concept"); // "concept" | "frequency"
  const [freqNavHighlight, setFreqNavHighlight] = useState(null);

  // Derive concept groups dynamically from pattern field
  const conceptGroups = useMemo(() => {
    const groupMap = {};
    PROBLEM_CATEGORIES.forEach((cat) => {
      cat.problems.forEach((p) => {
        if (!groupMap[p.pattern]) groupMap[p.pattern] = [];
        groupMap[p.pattern].push({ ...p, _category: cat.name });
      });
    });
    // Sort each group's problems by frequency desc
    Object.values(groupMap).forEach((probs) => probs.sort((a, b) => b.frequency - a.frequency));
    // Sort groups by the highest-frequency problem in each group (most interview-relevant first)
    return Object.entries(groupMap)
      .map(([pattern, problems]) => ({ name: pattern, problems }))
      .sort((a, b) => b.problems[0].frequency - a.problems[0].frequency);
  }, []);

  const handleFreqNav = useCallback((id) => {
    setViewMode("category");
    setFreqNavHighlight(id);
    setTimeout(() => setFreqNavHighlight(null), 1500);
  }, []);

  const viewBtn = (mode, label) => (
    <button
      onClick={() => setViewMode(mode)}
      className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A] ${
        viewMode === mode
          ? "bg-[#D9687A] text-[#FAF0EE] border-[#D9687A]"
          : "bg-transparent text-[#D9687A] border-[#D9687A] hover:bg-[#F9C9C9]"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-[#7D1535] mb-1">Practice Problems</h1>
      <p className="text-sm text-[#D9687A]/70 mb-5">Track your progress across all algorithm categories.</p>

      {/* View mode toggle + collapse all */}
      <div className="flex items-center justify-between gap-2 mb-6 flex-wrap">
        <div className="flex gap-2 flex-wrap">
          {viewBtn("category", "By Category")}
          {viewBtn("concept", "By Concept")}
          {viewBtn("frequency", "By Frequency")}
        </div>
        {viewMode !== "frequency" && (
          <button
            onClick={() => {
              if (allCollapsed) {
                setExpandSignal((s) => s + 1);
                setAllCollapsed(false);
              } else {
                setCollapseSignal((s) => s + 1);
                setAllCollapsed(true);
              }
            }}
            className="px-4 py-1.5 rounded-full text-xs font-semibold border border-[#D9687A]/40 text-[#D9687A]/70 hover:bg-[#F9C9C9] hover:text-[#7D1535] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A]"
          >
            {allCollapsed ? "Expand All" : "Collapse All"}
          </button>
        )}
      </div>

      <StatsBar stats={stats} showingCount={viewMode === "frequency" ? stats.total : undefined} />

      {viewMode !== "frequency" && (
        <>
          <FilterBar
            statusFilter={statusFilter} setStatusFilter={setStatusFilter}
            difficultyFilter={difficultyFilter} setDifficultyFilter={setDifficultyFilter}
          />
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            <span className="text-xs font-semibold text-[#D9687A]/70 uppercase tracking-wider">Order within groups</span>
            {[["concept", "By Concept"], ["frequency", "By Frequency ↓"]].map(([mode, label]) => (
              <button
                key={mode}
                onClick={() => setSortMode(mode)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A] ${
                  sortMode === mode
                    ? "bg-[#D9687A] text-[#FAF0EE] border-[#D9687A]"
                    : "bg-transparent text-[#D9687A] border-[#D9687A] hover:bg-[#F9C9C9]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </>
      )}

      {viewMode === "frequency" ? (
        <FrequencyListView studyData={studyData} onNavigate={handleFreqNav} />
      ) : viewMode === "category"
        ? PROBLEM_CATEGORIES.map((cat) => (
            <CategoryAccordion
              key={cat.name}
              category={cat}
              problemData={studyData.problems}
              onUpdateStatus={onUpdateStatus}
              onUpdateConfidence={onUpdateConfidence}
              statusFilter={statusFilter}
              difficultyFilter={difficultyFilter}
              highlightedId={highlightedProblem || freqNavHighlight}
              collapseSignal={collapseSignal}
              expandSignal={expandSignal}
              sortMode={sortMode}
            />
          ))
        : conceptGroups.map((group) => (
            <CategoryAccordion
              key={group.name}
              category={group}
              problemData={studyData.problems}
              onUpdateStatus={onUpdateStatus}
              onUpdateConfidence={onUpdateConfidence}
              statusFilter={statusFilter}
              difficultyFilter={difficultyFilter}
              highlightedId={highlightedProblem || freqNavHighlight}
              showCategoryChip
              collapseSignal={collapseSignal}
              expandSignal={expandSignal}
              sortMode={sortMode}
            />
          ))
      }
    </div>
  );
}

// ============================================================
// SECTION: Schedule — DayCard + ScheduleSection
// ============================================================

function DayCard({ dayInfo, allProblems, problemData, scheduleData, onProblemClick, onToggleComplete, day7Ids }) {
  const isDay7 = dayInfo.day === 7;
  const ids = isDay7 ? day7Ids : dayInfo.problems;
  const solved = ids.filter((id) => problemData[id]?.status === "Solved").length;
  const progress = ids.length > 0 ? solved / ids.length : 0;
  const isComplete = scheduleData[`day${dayInfo.day}`]?.complete ?? false;

  const getName = (id) => allProblems.find((p) => p.id === id)?.name ?? id;

  const statusDot = (id) => {
    const s = problemData[id]?.status ?? "Not Started";
    if (s === "Solved") return "bg-[#7D1535]";
    if (s === "In Progress") return "bg-[#D9687A]";
    return "bg-[#F9C9C9] border border-[#D9687A]/40";
  };

  return (
    <div
      className={`rounded-xl border bg-[#F9C9C9] border-[#D9687A]/20 p-5 flex flex-col gap-4 transition-all duration-300 ${
        isComplete ? "border-[#7D1535]/30 opacity-90" : ""
      }`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1 flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full flex-shrink-0 ${
                isComplete ? "bg-[#7D1535] text-[#FAF0EE]" : "bg-[#D9687A]/20 text-[#D9687A]"
              }`}
            >
              Day {dayInfo.day}
            </span>
            {isComplete && <span className="text-xs text-[#7D1535] font-medium">Complete</span>}
          </div>
          <h3 className="font-serif font-bold text-[#7D1535] text-base leading-snug">{dayInfo.focus}</h3>
          {dayInfo.concept && (
            <p className="text-[13px] italic leading-snug" style={{ color: 'rgba(212, 105, 123, 0.8)' }}>
              {dayInfo.concept}
            </p>
          )}
          <p className="text-xs text-[#D9687A]/70 mt-0.5">{solved}/{ids.length} solved</p>
        </div>
        <div className="relative flex-shrink-0 flex items-center justify-center w-12 h-12">
          <MiniRing progress={progress} size={48} />
          <span className="absolute text-[10px] font-bold text-[#7D1535] pointer-events-none">
            {Math.round(progress * 100)}%
          </span>
        </div>
      </div>

      {/* Problem list */}
      <div className="space-y-1">
        {isDay7 && ids.length === 0 ? (
          <p className="text-xs text-[#D9687A]/60 italic px-2">All problems solved — amazing work!</p>
        ) : (
          ids.map((id) => (
            <button
              key={id} type="button"
              onClick={() => onProblemClick(id)}
              className="flex items-center gap-2 w-full text-left px-2 py-1 rounded-md hover:bg-[#D9687A]/10 transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A]"
            >
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${statusDot(id)}`} />
              <span
                className={`text-xs transition-colors group-hover:text-[#D9687A] ${
                  problemData[id]?.status === "Solved" ? "line-through text-[#7D1535]/60" : "text-[#7D1535]"
                }`}
              >
                {getName(id)}
              </span>
            </button>
          ))
        )}
      </div>

      {/* Day 7 behavioral reminder */}
      {isDay7 && (
        <div className="bg-[#FAF0EE] rounded-lg p-3 border border-[#D9687A]/20 text-left">
          <p className="text-xs font-bold text-[#7D1535] mb-1">Behavioral Prep Reminder</p>
          <p className="text-xs text-[#7D1535]/70 leading-relaxed">
            Review your CARL stories for each Amazon Leadership Principle. Practice 2–3 responses
            out loud. Time yourself — aim for 90–120 seconds per answer.
          </p>
        </div>
      )}

      {/* Toggle button */}
      <button
        type="button"
        onClick={() => onToggleComplete(dayInfo.day)}
        className={`w-full py-2 px-4 rounded-lg text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D1535] ${
          isComplete
            ? "bg-[#7D1535]/10 text-[#7D1535] hover:bg-[#7D1535]/20"
            : "bg-[#D9687A] text-[#FAF0EE] hover:bg-[#7D1535]"
        }`}
      >
        {isComplete ? "↩ Mark Incomplete" : "✓ Mark Day Complete"}
      </button>
    </div>
  );
}

function ScheduleSection({ studyData, allProblems, onToggleComplete, onProblemClick }) {
  // Deterministic: first 2 unsolved problems sorted by id
  const day7Ids = useMemo(() => {
    return allProblems
      .filter((p) => studyData.problems[p.id]?.status !== "Solved")
      .map((p) => p.id)
      .sort()
      .slice(0, 2);
  }, [allProblems, studyData.problems]);

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-[#7D1535] mb-1">7-Day Study Schedule</h1>
      <p className="text-sm text-[#D9687A]/70 mb-6">A structured plan to cover every major topic before your interview.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SCHEDULE.map((day) => (
          <DayCard
            key={day.day}
            dayInfo={day}
            allProblems={allProblems}
            problemData={studyData.problems}
            scheduleData={studyData.schedule}
            onProblemClick={onProblemClick}
            onToggleComplete={onToggleComplete}
            day7Ids={day.day === 7 ? day7Ids : []}
          />
        ))}
      </div>
    </div>
  );
}

// ============================================================
// SECTION: Frameworks — REACT, CARL, Leadership Principles
// ============================================================

function FrameworkCard({ title, subtitle, items }) {
  return (
    <div className="bg-[#F9C9C9] rounded-xl border border-[#D9687A]/20 p-6 flex flex-col gap-4">
      <div>
        <h3 className="font-serif font-bold text-[#7D1535] text-xl">{title}</h3>
        <p className="text-xs text-[#D9687A]/70 mt-1">{subtitle}</p>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.letter} className="flex gap-3 items-start">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D9687A] text-[#FAF0EE] flex items-center justify-center text-sm font-bold">
              {item.letter}
            </span>
            <div>
              <p className="font-semibold text-[#7D1535] text-sm">{item.word}</p>
              <p className="text-xs text-[#7D1535]/70 mt-0.5 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LPBadge({ lp }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div>
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A] ${
          expanded
            ? "bg-[#D9687A] text-[#FAF0EE]"
            : "bg-[#FAF0EE] border border-[#D9687A] text-[#7D1535] hover:bg-[#F9C9C9]"
        }`}
        aria-expanded={expanded}
      >
        {lp.name}
      </button>
      {expanded && (
        <div className="mt-1.5 px-3 py-2.5 bg-[#F9C9C9] rounded-lg border border-[#D9687A]/20 text-xs text-[#7D1535]/80 leading-relaxed">
          {lp.tip}
        </div>
      )}
    </div>
  );
}

function FrameworksSection() {
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-[#7D1535] mb-1">Interview Frameworks</h1>
      <p className="text-sm text-[#D9687A]/70 mb-6">Structured approaches for both coding and behavioral questions.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <FrameworkCard title="REACT Framework" subtitle="For technical / coding problems" items={REACT_FRAMEWORK} />
        <FrameworkCard title="CARL Framework" subtitle="For behavioral questions" items={CARL_FRAMEWORK} />
      </div>

      <div>
        <h2 className="font-serif font-bold text-[#7D1535] text-xl mb-1">Amazon Leadership Principles</h2>
        <p className="text-xs text-[#D9687A]/70 mb-5">Click any principle to reveal interview prep tips.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {LEADERSHIP_PRINCIPLES.map((lp) => (
            <LPBadge key={lp.name} lp={lp} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SECTION: Reset Confirmation Modal
// ============================================================

function ResetModal({ onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="reset-title">
      <div className="bg-[#FAF0EE] rounded-2xl shadow-2xl p-6 max-w-sm w-full border border-[#F9C9C9]">
        <h2 id="reset-title" className="font-serif font-bold text-[#7D1535] text-xl mb-2">Reset All Progress?</h2>
        <p className="text-sm text-[#7D1535]/70 leading-relaxed mb-6">
          This will clear all problem statuses, confidence ratings, and schedule completions. This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            type="button" onClick={onCancel}
            className="px-4 py-2 text-sm rounded-lg border border-[#D9687A]/30 text-[#D9687A] hover:bg-[#F9C9C9] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A]"
          >Cancel</button>
          <button
            type="button" onClick={onConfirm}
            className="px-4 py-2 text-sm rounded-lg bg-[#D9687A] text-[#FAF0EE] hover:bg-[#7D1535] transition-colors font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D1535]"
          >Reset Everything</button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SECTION: Sidebar
// ============================================================

const NAV_ITEMS = [
  { id: "problems", label: "Practice Problems", icon: "◉" },
  { id: "schedule", label: "7-Day Schedule", icon: "▦" },
  { id: "frameworks", label: "CARL & REACT", icon: "✦" },
];

function SidebarContent({ overallScore, stats, activeSection, setActiveSection, onReset, onClose }) {
  const progress = overallScore / 100;
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 flex-1 overflow-y-auto">
        <div className="flex items-center justify-between mb-1">
          <h1 className="font-serif font-bold text-[#7D1535] text-xl leading-tight">Amazon SDE</h1>
          {onClose && (
            <button type="button" onClick={onClose} className="p-1 rounded hover:bg-[#F9C9C9] text-[#D9687A] md:hidden focus:outline-none" aria-label="Close menu">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        <p className="text-xs text-[#D9687A]/70 mb-7">Intern Interview Prep</p>

        {/* Circular progress ring */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            <CircularProgress progress={progress} size={120} strokeWidth={12} />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="font-bold text-2xl text-[#7D1535] leading-none">{overallScore}%</span>
            </div>
          </div>
          <p className="text-xs font-semibold text-[#7D1535] mt-3">Overall Readiness</p>
          <p className="text-xs text-[#D9687A]/70">{stats.solved} / {stats.total} problems solved</p>
        </div>

        {/* Navigation */}
        <nav className="space-y-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id} type="button"
              onClick={() => { setActiveSection(item.id); onClose?.(); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A] ${
                activeSection === item.id
                  ? "bg-[#D9687A] text-[#7D1535] font-bold"
                  : "text-[#D9687A] hover:bg-[#F9C9C9] font-medium"
              }`}
              aria-current={activeSection === item.id ? "page" : undefined}
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="px-4 pb-5 pt-3 border-t border-[#F9C9C9]">
        <button
          type="button"
          onClick={() => { onReset(); onClose?.(); }}
          className="w-full py-2 px-3 text-xs text-[#D9687A]/70 hover:text-[#7D1535] hover:bg-[#F9C9C9] rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A]"
        >
          Reset All Progress
        </button>
      </div>
    </div>
  );
}

// ============================================================
// SECTION: Main Dashboard Component
// ============================================================

export default function StudyDashboard() {
  const allProblems = useMemo(() => PROBLEM_CATEGORIES.flatMap((c) => c.problems), []);

  const [studyData, setStudyData] = useState(() => loadFromStorage(allProblems));
  const [activeSection, setActiveSection] = useState("problems");
  const [highlightedProblem, setHighlightedProblem] = useState(null);
  const [showResetModal, setShowResetModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    saveToStorage(studyData);
  }, [studyData]);

  const stats = useMemo(() => {
    const entries = Object.values(studyData.problems);
    const solved = entries.filter((p) => p.status === "Solved").length;
    const inProgress = entries.filter((p) => p.status === "In Progress").length;
    const withConf = entries.filter((p) => p.confidence > 0);
    const avgConfidence = withConf.length > 0
      ? withConf.reduce((s, p) => s + p.confidence, 0) / withConf.length
      : 0;
    return { total: allProblems.length, solved, inProgress, avgConfidence };
  }, [studyData.problems, allProblems.length]);

  const overallScore = useMemo(() => {
    const { total, solved, inProgress, avgConfidence } = stats;
    const base = (solved * 2 + inProgress) / (total * 2);
    const final = base * 0.7 + (avgConfidence / 5) * 0.3;
    return Math.round(final * 100);
  }, [stats]);

  const handleUpdateStatus = useCallback((id, status) => {
    setStudyData((prev) => ({
      ...prev,
      problems: { ...prev.problems, [id]: { ...prev.problems[id], status } },
    }));
  }, []);

  const handleUpdateConfidence = useCallback((id, confidence) => {
    setStudyData((prev) => ({
      ...prev,
      problems: { ...prev.problems, [id]: { ...prev.problems[id], confidence } },
    }));
  }, []);

  const handleToggleDayComplete = useCallback((day) => {
    const key = `day${day}`;
    setStudyData((prev) => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [key]: { complete: !(prev.schedule[key]?.complete ?? false) },
      },
    }));
  }, []);

  const handleReset = useCallback(() => {
    setStudyData(buildInitialData(allProblems));
    setShowResetModal(false);
  }, [allProblems]);

  const handleProblemClick = useCallback((id) => {
    setActiveSection("problems");
    setHighlightedProblem(id);
    setMobileMenuOpen(false);
    const timer = setTimeout(() => setHighlightedProblem(null), 3000);
    return () => clearTimeout(timer);
  }, []);

  const sidebarProps = {
    overallScore, stats, activeSection, setActiveSection,
    onReset: () => setShowResetModal(true),
  };

  return (
    <div className="min-h-screen bg-[#FAF0EE] flex font-sans">

      {/* Mobile backdrop */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/30 z-20 md:hidden" onClick={() => setMobileMenuOpen(false)} aria-hidden="true" />
      )}

      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-60 bg-[#FAF0EE] border-r border-[#F9C9C9] z-30 overflow-hidden">
        <SidebarContent {...sidebarProps} />
      </aside>

      {/* Mobile slide-in sidebar */}
      <aside
        className={`md:hidden fixed left-0 top-0 bottom-0 w-72 bg-[#FAF0EE] border-r border-[#F9C9C9] z-30 overflow-hidden transform transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <SidebarContent {...sidebarProps} onClose={() => setMobileMenuOpen(false)} />
      </aside>

      {/* Main content */}
      <div className="flex-1 md:ml-60 flex flex-col min-h-screen">

        {/* Mobile top bar */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 bg-[#FAF0EE] border-b border-[#F9C9C9] sticky top-0 z-10">
          <button
            type="button" onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-lg hover:bg-[#F9C9C9] text-[#7D1535] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A]"
            aria-label="Open navigation menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <span className="font-serif font-bold text-[#7D1535] text-lg">Amazon SDE Prep</span>
          <div className="w-9" />
        </header>

        {/* Page content */}
        <main className="flex-1 px-4 py-6 md:px-8 md:py-8 max-w-5xl w-full">
          {activeSection === "problems" && (
            <ProblemsSection
              studyData={studyData}
              stats={stats}
              onUpdateStatus={handleUpdateStatus}
              onUpdateConfidence={handleUpdateConfidence}
              highlightedProblem={highlightedProblem}
            />
          )}
          {activeSection === "schedule" && (
            <ScheduleSection
              studyData={studyData}
              allProblems={allProblems}
              onToggleComplete={handleToggleDayComplete}
              onProblemClick={handleProblemClick}
            />
          )}
          {activeSection === "frameworks" && <FrameworksSection />}
        </main>
      </div>

      {showResetModal && (
        <ResetModal onConfirm={handleReset} onCancel={() => setShowResetModal(false)} />
      )}
    </div>
  );
}
