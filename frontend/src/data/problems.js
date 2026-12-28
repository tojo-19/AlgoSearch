
const problems = [
    {
        id: "cf-4a",
        title: "Watermelon",
        platform: "Codeforces",
        rating: 800,
        difficulty: "Easy",
        tags: ["Math", "Brute Force"],
        url: "https://codeforces.com/problemset/problem/4/A"
    },
    {
        id: "cf-455a",
        title: "Boredom",
        platform: "Codeforces",
        rating: 1500,
        difficulty: "Medium",
        tags: ["DP"],
        url: "https://codeforces.com/problemset/problem/455/A"
    },
    {
        id: "cses-1068",
        title: "Weird Algorithm",
        platform: "CSES",
        rating: null,
        difficulty: "Easy",
        tags: ["Implementation", "Math"],
        url: "https://cses.fi/problemset/task/1068/"
    },
    {
        id: "cses-1633",
        title: "Dice Combinations",
        platform: "CSES",
        rating: null,
        difficulty: "Medium",
        tags: ["DP"],
        url: "https://cses.fi/problemset/task/1633/"
    },
    {
        id: "lc-1",
        title: "Two Sum",
        platform: "LeetCode",
        rating: null,
        difficulty: "Easy",
        tags: ["Array", "Hash Table"],
        url: "https://leetcode.com/problems/two-sum/"
    },
    {
        id: "atc-dp-a",
        title: "Frog 1",
        platform: "AtCoder",
        rating: null,
        difficulty: "Easy",
        tags: ["DP"],
        url: "https://atcoder.jp/contests/dp/tasks/dp_a"
    },
    {
        id: "cc-example",
        title: "CodeChef Practice Problems",
        platform: "CodeChef",
        rating: null,
        difficulty: "Unknown",
        tags: ["Implementation"],
        url: "https://www.codechef.com/practice"
    },

  {
    id: "lc-20",
    title: "Valid Parentheses",
    platform: "LeetCode",
    rating: null,
    difficulty: "Easy",
    tags: ["String", "Stack"],
    url: "https://leetcode.com/problems/valid-parentheses/"
  },
  {
    id: "lc-21",
    title: "Merge Two Sorted Lists",
    platform: "LeetCode",
    rating: null,
    difficulty: "Easy",
    tags: ["Linked List", "Recursion"],
    url: "https://leetcode.com/problems/merge-two-sorted-lists/"
  },
  {
    id: "lc-121",
    title: "Best Time to Buy and Sell Stock",
    platform: "LeetCode",
    rating: null,
    difficulty: "Easy",
    tags: ["Array", "Dynamic Programming"],
    url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"
  },
  {
    id: "lc-125",
    title: "Valid Palindrome",
    platform: "LeetCode",
    rating: null,
    difficulty: "Easy",
    tags: ["String", "Two Pointers"],
    url: "https://leetcode.com/problems/valid-palindrome/"
  },
  {
    id: "lc-49",
    title: "Group Anagrams",
    platform: "LeetCode",
    rating: null,
    difficulty: "Medium",
    tags: ["Array", "Hash Table", "String"],
    url: "https://leetcode.com/problems/group-anagrams/"
  },
  {
    id: "lc-200",
    title: "Number of Islands",
    platform: "LeetCode",
    rating: null,
    difficulty: "Medium",
    tags: ["Array", "Depth-First Search", "Breadth-First Search", "Graph"],
    url: "https://leetcode.com/problems/number-of-islands/"
  },
  {
    id: "lc-322",
    title: "Coin Change",
    platform: "LeetCode",
    rating: null,
    difficulty: "Medium",
    tags: ["Array", "Dynamic Programming"],
    url: "https://leetcode.com/problems/coin-change/"
  },
  {
    id: "lc-42",
    title: "Trapping Rain Water",
    platform: "LeetCode",
    rating: null,
    difficulty: "Difficult",
    tags: ["Array", "Two Pointers", "Dynamic Programming", "Stack"],
    url: "https://leetcode.com/problems/trapping-rain-water/"
  },
  {
    id: "lc-4",
    title: "Median of Two Sorted Arrays",
    platform: "LeetCode",
    rating: null,
    difficulty: "Difficult",
    tags: ["Array", "Binary Search", "Divide and Conquer"],
    url: "https://leetcode.com/problems/median-of-two-sorted-arrays/"
  },

  // CSES - Introductory Problems
  {
    id: "cses-1083",
    title: "Missing Number",
    platform: "CSES",
    rating: null,
    difficulty: "Easy",
    tags: ["Array", "Math"],
    url: "https://cses.fi/problemset/task/1083/"
  },
  {
    id: "cses-1069",
    title: "Repetitions",
    platform: "CSES",
    rating: null,
    difficulty: "Easy",
    tags: ["String", "Implementation"],
    url: "https://cses.fi/problemset/task/1069/"
  },
  {
    id: "cses-1094",
    title: "Increasing Array",
    platform: "CSES",
    rating: null,
    difficulty: "Easy",
    tags: ["Array", "Greedy"],
    url: "https://cses.fi/problemset/task/1094/"
  },
  {
    id: "cses-1072",
    title: "Two Knights",
    platform: "CSES",
    rating: null,
    difficulty: "Easy",
    tags: ["Math", "Combinatorics"],
    url: "https://cses.fi/problemset/task/1072/"
  },
  {
    id: "cses-1617",
    title: "Bit Strings",
    platform: "CSES",
    rating: null,
    difficulty: "Easy",
    tags: ["Math", "Combinatorics"],
    url: "https://cses.fi/problemset/task/1617/"
  },

  // CSES - Sorting and Searching
  {
    id: "cses-1621",
    title: "Distinct Numbers",
    platform: "CSES",
    rating: null,
    difficulty: "Easy",
    tags: ["Sorting", "Set"],
    url: "https://cses.fi/problemset/task/1621/"
  },
  {
    id: "cses-1084",
    title: "Apartments",
    platform: "CSES",
    rating: null,
    difficulty: "Easy",
    tags: ["Sorting", "Greedy", "Two Pointers"],
    url: "https://cses.fi/problemset/task/1084/"
  },
  {
    id: "cses-1090",
    title: "Ferris Wheel",
    platform: "CSES",
    rating: null,
    difficulty: "Easy",
    tags: ["Sorting", "Two Pointers", "Greedy"],
    url: "https://cses.fi/problemset/task/1090/"
  },
  {
    id: "cses-1091",
    title: "Concert Tickets",
    platform: "CSES",
    rating: null,
    difficulty: "Medium",
    tags: ["Multiset", "Binary Search"],
    url: "https://cses.fi/problemset/task/1091/"
  },
  {
    id: "cses-1629",
    title: "Movie Festival",
    platform: "CSES",
    rating: null,
    difficulty: "Medium",
    tags: ["Sorting", "Greedy"],
    url: "https://cses.fi/problemset/task/1629/"
  },
  {
    id: "cses-1640",
    title: "Sum of Two Values",
    platform: "CSES",
    rating: null,
    difficulty: "Easy",
    tags: ["Sorting", "Two Pointers", "Hashing"],
    url: "https://cses.fi/problemset/task/1640/"
  },
  {
    id: "cses-1643",
    title: "Maximum Subarray Sum",
    platform: "CSES",
    rating: null,
    difficulty: "Medium",
    tags: ["Array", "Kadane Algorithm"],
    url: "https://cses.fi/problemset/task/1643/"
  },

  // CSES - Dynamic Programming
  {
    id: "cses-1634",
    title: "Minimizing Coins",
    platform: "CSES",
    rating: null,
    difficulty: "Medium",
    tags: ["DP", "Knapsack"],
    url: "https://cses.fi/problemset/task/1634/"
  },
  {
    id: "cses-1635",
    title: "Coin Combinations I",
    platform: "CSES",
    rating: null,
    difficulty: "Medium",
    tags: ["DP", "Combinatorics"],
    url: "https://cses.fi/problemset/task/1635/"
  },
  {
    id: "cses-1636",
    title: "Coin Combinations II",
    platform: "CSES",
    rating: null,
    difficulty: "Medium",
    tags: ["DP", "Knapsack"],
    url: "https://cses.fi/problemset/task/1636/"
  },
  {
    id: "cses-1637",
    title: "Removing Digits",
    platform: "CSES",
    rating: null,
    difficulty: "Easy",
    tags: ["DP", "Math"],
    url: "https://cses.fi/problemset/task/1637/"
  },
  {
    id: "cses-1158",
    title: "Book Shop",
    platform: "CSES",
    rating: null,
    difficulty: "Medium",
    tags: ["DP", "Knapsack"],
    url: "https://cses.fi/problemset/task/1158/"
  },

  // CSES - Graph Algorithms
  {
    id: "cses-1192",
    title: "Counting Rooms",
    platform: "CSES",
    rating: null,
    difficulty: "Easy",
    tags: ["Graph", "DFS", "BFS", "Grid"],
    url: "https://cses.fi/problemset/task/1192/"
  },
  {
    id: "cses-1193",
    title: "Labyrinth",
    platform: "CSES",
    rating: null,
    difficulty: "Medium",
    tags: ["Graph", "BFS", "Shortest Path"],
    url: "https://cses.fi/problemset/task/1193/"
  },
  {
    id: "cses-1666",
    title: "Building Roads",
    platform: "CSES",
    rating: null,
    difficulty: "Easy",
    tags: ["Graph", "DFS", "Connected Components"],
    url: "https://cses.fi/problemset/task/1666/"
  },
  {
    id: "cses-1667",
    title: "Message Route",
    platform: "CSES",
    rating: null,
    difficulty: "Medium",
    tags: ["Graph", "BFS", "Shortest Path"],
    url: "https://cses.fi/problemset/task/1667/"
  },
  {
    id: "cses-1668",
    title: "Building Teams",
    platform: "CSES",
    rating: null,
    difficulty: "Medium",
    tags: ["Graph", "BFS", "Bipartite Graph"],
    url: "https://cses.fi/problemset/task/1668/"
  },
  {
    id: "cses-1671",
    title: "Shortest Routes I",
    platform: "CSES",
    rating: null,
    difficulty: "Medium",
    tags: ["Graph", "Dijkstra", "Shortest Path"],
    url: "https://cses.fi/problemset/task/1671/"
  }



];

export default problems;
