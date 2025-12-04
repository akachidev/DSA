// reverse a string

const reverseString = (string) => {
    const arr = string.split("")
    
    let left = 0
    let right = arr.length - 1 

    while (left < right) {
        const temp = arr[left]
        arr[left] = arr[right]
        arr[right] = temp

        left++
        right--
        
    }
    return arr.join("")
}

// call the function
// console.log(reverseString("akachi"))




const bruteForceTwoSum = (arr, target) => {

    for (let i = 0; i < arr.length; i++) {
        for (j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === target) {
                return [i, j]
            }
        }
    }
    return []
}
    

// calling the function
// console.log(bruteForceTwoSum([3, 7, 6, 15], 9))


// find two sum 
const twoSum = (arr, target) => {
        let seen  = new Map()
    
    for(let i = 0; i < arr.length; i++) {
        const complement = target - arr[i]

        if (seen.has(complement)) return [seen.get(complement), i]
        seen.set(arr[i] , i)

    }
    return []
}


//calling the function
// console.log(twoSum([2,  11, 12, 9, 7], 9))



// find palindrome
const isPalindrome = (string) => {

    const arr = string.split("")

    let left = 0
    let right = arr.length - 1

    while (left < right) {
    if (arr[left] !== arr[right]) {
        return false
    }
    left++
    right--
    }
    return true

}

// calling the function
// console.log(isPalindrome("racecar"))



// flizbuzz dsa
const fizzBuzz = (n) => {
    const result = []

    for (let i = 1; i < + n; i++) {
        if(i % 15 === 0) {
            result.push("FizzBuzz")
        } else if (i % 3 === 0) {
            result.push("Fizz")
        } else if (i % 5 === 0) {
            result.push("Buzz")
        } else {
            result.push(String(i))
        }
    }

    return result
}

// calling the function
// console.log(fizzBuzz(10))



// contains duplicate?
const hasDuplicate = (arr) => {

    const seen = new Set()

    for (let n of arr) {
        if (seen.has(n)) return true
        seen.add(n)
    }

    return false
}

// calling the function
// console.log(hasDuplicate([1, 2, 3, 1]))


const findAllDuplicates = (arr) => {
    const seen = new Set();
    const duplicates = new Set();

    for (let n of arr) {
        if (seen.has(n)) {
            duplicates.add(n);
        } else {
            seen.add(n);
        }
    }

    return [...duplicates];
}

// console.log(findAllDuplicates([1, 2, 3, 1, 2, 5, 2]));


const mergeSortedArrays = (arr1, arr2) => {
    const merged = []
    let i = 0
    let j = 0
    

    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] <= arr2[j]) {
            merged.push(arr1[i])
            i++
        } else {
            merged.push(arr2[j])
            j++
        }

        while (i < arr1.length) return merged.push(arr1[i++])
        while (j < arr2.length) return merged.push(arr2[j++] )
        
    }

    return merged
}

// call the function
// console.log(mergeSortedArrays([1, 3, 5], [2, 4, 6]))


const maxInArray = (arr) => {

    if (arr.length === 0) return - Infinity
    
    let max = arr[0]

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i]
        }
    }

    return max  
}

// call the function
// console.log(maxInArray([3, 5, 20, 8, 1]))

const countChars = (string) => {
    const freq = {}


    for (const char of string) {
        freq[char] = ( freq[char] || 0) + 1
    }

    return freq
}

// call the function
// console.log(countChars("hello world"))


const fibonacci = (n) => {
    if (n <= 0) return 0
    if (n === 1) return 1

    let a = 0
    let b = 1
    let fib = 0

    for (let i = 2; i <= n; i++) {
        fib = a + b
        a = b
        b = fib
    }

    return fib
}

// call the function
// console.log(fibonacci(10))


const missingNumber = (arr) => {

    const n = arr.length 

    const expectedSum = n * (n + 1) / 2 
    const actualSum = arr.reduce((acc, v) => acc + v, 0)

    return expectedSum - actualSum
}


// caall the function
// console.log(missingNumber([3, 0, 1]))


const binarySearch = (arr, target) => {
    let left = 0
    let right = arr.length - 1

    while (left <= right) {
        const mid = Math.floor((left + right) / 2)
        const value = arr[mid]

        if (value === target) {
            return mid
        }

        if (value < target) {
            left = mid + 1
        } else {
            right = mid -1
        }

        
    }
    return -1 
}

// call the function
// console.log('Binary search:', binarySearch([1, 2, 4, 6, 10, 12, 13, 20, 24], 6))


const onebitCharactter = (bits) => {
    let i = 0

    while (i <= bits.length - 1) {
        if (bits[i] === 1) {
             i += 2
        } else {
            i += 1
         }
    }
    return i === bits.length - 1
}

// call the function
console.log(onebitCharactter([1, 0, 1]))