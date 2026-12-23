class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {number}
     */
    countComponents(n, edges) {
        const unionFind = new UnionFind(n);
        let connectedComponents = n
        for(let [a, b] of edges) {
            connectedComponents -= unionFind.union(a, b);
        }
        return connectedComponents;
    }
}

class UnionFind {
    constructor(n) {
        this.par = new Map();
        this.rank = new Map();
        for(let i = 0; i < n; i++) {
            this.par.set(i, i);
            this.rank.set(i, 1);
        }
    }

    find(n) {
        let p = this.par.get(n);
        while(p !== this.par.get(p)) {
            this.par.set(p, this.par.get(this.par.get(p)));
            p = this.par.get(p);
        }
        return p;
    }

    union(n1, n2) {
        let p1 = this.find(n1);
        let p2 = this.find(n2);

        if(p1 === p2) return 0;

        if(this.rank.get(p2) > this.rank.get(p1)) {
            this.par.set(p1, p2);
            this.rank.set(p2, this.rank.get(p1));
        } else {
            this.par.set(p2, p1);
            this.rank.set(p1, this.rank.get(p2));
        }
        return 1;
    }
}