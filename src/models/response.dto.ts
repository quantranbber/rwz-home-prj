export interface ResponsePayload<T> {
	message?: string
	channel?: string
	data?: T
	meta?: any
}

export class HttpResponse<T> {
	private payload: ResponsePayload<T> = {}

	constructor(d: {data?: T; message?: string}) {
		this.payload.data = d.data
		this.payload.message = d.message
	}

	withMeta(meta: any): HttpResponse<T> {
		this.payload.meta = meta
		return this
	}

	build(): ResponsePayload<T> {
		return this.payload
	}
}
