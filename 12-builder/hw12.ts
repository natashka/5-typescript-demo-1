type REQUEST_TYPE = 'GET' | 'POST' | 'PUT' | 'DELETE'| 'PATCH';

class HttpRequestBuilder {
    reqType: REQUEST_TYPE;
    body = null;
    headers: Map<string, string> = new Map<string, string>();
    url: string;

    setType(value: REQUEST_TYPE): HttpRequestBuilder {
        this.reqType = value;
        return this;
    }

    setBody(body: string): HttpRequestBuilder {
        this.body = JSON.parse(body);
        console.log(this.body);
        return this;
    }

    setHeader(key: string, value: string): HttpRequestBuilder {
        this.headers.set(key, value);
        return this;
    }

    setUrl(url: string): HttpRequestBuilder {
        this.url = url;
        return this;
    }

    async exec() {
        let request = {
            method: this.reqType,
            headers: Object.fromEntries(this.headers),
            body: this.body ? JSON.stringify(this.body) : null,
        };
        const res = await fetch(this.url, request);
        return await res.json();
    }
}

let res = await new HttpRequestBuilder().setUrl("https://httpbin.org/post")
    .setType("POST")
    .setHeader("Accept", "application/json")
    .setHeader("Content-Type", 'application/json')
    .setBody('{"name": "Alice"}')
    .exec();
console.log(res);

