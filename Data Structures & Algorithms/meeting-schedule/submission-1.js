/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {boolean}
     */
    canAttendMeetings(intervals) {
        intervals.sort((prevInterval, currentInterval) => prevInterval.start - currentInterval.start)
        for(let i = 1; i < intervals.length; i++) {
            let firstInterval = intervals[i - 1];
            let secondInterval = intervals[i];
            if(firstInterval.end > secondInterval.start) {
                return false
            }
        }
        return true;
    }
}
