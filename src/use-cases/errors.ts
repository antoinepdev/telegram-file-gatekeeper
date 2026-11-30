export class InvalidFileLinkError extends Error {
	constructor() {
		super('Invalid file link')
		this.name = 'InvalidFileLinkError'
	}
}
