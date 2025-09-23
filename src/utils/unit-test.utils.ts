import {HttpStatusCode} from '@/enums/common.enum'
import {expect} from 'chai'

export function errorAssertion(
	error: any,
	errorType?: any,
	statusCode?: HttpStatusCode,
	errorMessage?: string,
): Record<string, any> {
	let assertionResult: Record<string, any>

	try {
		if (errorType) {
			expect(error).to.be.instanceOf(errorType)
		}
		if (statusCode) {
			expect(error.statusCode).to.be.equal(statusCode)
		}
		if (errorMessage) {
			expect(error.message).to.be.equal(errorMessage)
		}
	} catch (assertionError) {
		assertionResult = assertionError
	}

	return assertionResult
}
