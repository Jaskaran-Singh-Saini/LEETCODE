class Solution:
    def findKthLargest(self, nums: List[int], k: int) -> int:
        k = len(nums) - k

        def quickSelect(l, r):
            pivot = nums[random.randint(l, r)]

            lt, i, gt = l, l, r

            while i <= gt:
                if nums[i] < pivot:
                    nums[lt], nums[i] = nums[i], nums[lt]
                    lt += 1
                    i += 1

                elif nums[i] > pivot:
                    nums[gt], nums[i] = nums[i], nums[gt]
                    gt -= 1

                else:
                    i += 1

            if k < lt:
                return quickSelect(l, lt - 1)

            elif k > gt:
                return quickSelect(gt + 1, r)

            else:
                return nums[k]

        return quickSelect(0, len(nums) - 1)