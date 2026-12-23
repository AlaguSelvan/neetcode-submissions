/**
 * const PriorityQueue = require('priority-queue-js');
 */

class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @param {number} src
     * @returns {Object}
     */
    shortestPath(n, edges, src) {
        const minHeap = new PriorityQueue((a, b) => a[0] - b[0]);
        const adj = {};
        for(let i = 0; i < n; i++) {
            adj[i] = [];
        }

        for(let [src, d, w] of edges) {
            adj[src].push([d, w]);
        }
        const shortest = {};
        minHeap.enqueue([0, src])
        while(!minHeap.isEmpty()) {
            const [w1, n1] = minHeap.dequeue();
            if(shortest.hasOwnProperty(n1)) {
                continue;
            }
            shortest[n1] = w1;

            for (const [n2, w2] of adj[n1]) {
                if (!shortest.hasOwnProperty(n2)) {
                    minHeap.enqueue([w1 + w2, n2]);
                }
            }

        }

        for (let i = 0; i < n; i++) {
            if (!shortest.hasOwnProperty(i)) {
                shortest[i] = -1;
            }
        }

        return shortest;
    }

    // shortestPath(n, edges, src) {
    //     let adj = {};
    //     let minHeap = []
    //     for(let i = 0; i < n; i++) {
    //         adj[i] = [];
    //     }

    //     for(let [src, dst, weight] of edges) {
    //         adj[src].push([weight, dst]);
    //     }

    //     minHeap.push({node: src, time: 0});
    //     let shortest = {};
    //     while(minHeap.length > 0) {
    //         const {node, time} = minHeap.shift();

    //         if(shortest.hasOwnProperty(node)) {
    //             continue;
    //         }

    //         shortest[node] = time;

    //         for (const [w2, n2] of adj[node]) {
    //             if (!shortest.hasOwnProperty(n2)) {
    //                 minHeap.push({node: n2, time: w2 + time});
    //                 minHeap.sort((a, b) => a.time - b.time)
    //             }
    //         }
    //     }
    //     return shortest;
    // }

}
