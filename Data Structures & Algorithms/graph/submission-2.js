class Graph {
    constructor() {
        this.adjList = new Map();
    }

    /**
     * @param {number} src
     * @param {number} dst
     * @return {void}
     */
    addEdge(src, dst) {
        if(!this.adjList.has(src)) {
            this.adjList.set(src, new Set());
        }
        if(!this.adjList.has(dst)) {
            this.adjList.set(dst, new Set());
        }

        this.adjList.set(src, this.adjList.get(src).add(dst));
        console.log("adjList", this.adjList.get(src));
    }

    /**
     * @param {number} src
     * @param {number} dst
     * @return {boolean}
     */
    removeEdge(src, dst) {
        if(this.adjList.has(src)) {
            let edge = this.adjList.get(src);
            const isExist = edge.delete(dst);
            this.adjList.set(src, edge)
            return isExist;            
        } else {
            return false;
        }
    }

    /**
     * @param {number} src
     * @param {number} dst
     * @return {boolean}
     */

    dfs(src, dst, visited = new Set()) {
        if(src === dst) {
            return true
        }
        visited.add(src);
        for(let edge of this.adjList.get(src)) {
            if(!visited.has(src) && this.dfs(edge, dst, visited)) {
                return true
            }
        }

        return false
    }


    bfs(src, dst) {
        let visited = new Set();
        let queue = [];
        queue.push(src);

        while(queue.length) {
            let node = queue.pop();
            if(visited.has(node)) {
                continue;
            }
            if(node === dst) {
                return true
            }
            visited.add(node)
            console.log("adjListNodes",node, this.adjList.get(node))
            for(let edge of this.adjList.get(node)) {
                queue.push(edge);
            }
        }
        return false
    }

    /**
     * @param {number} src
     * @param {number} dst
     * @return {boolean}
     */
    hasPath(src, dst) {
        return this.bfs(src, dst)
        return this.dfs(src, dst)
    }
}
