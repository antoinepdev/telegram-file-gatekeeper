export interface Requirement {
	id: string | number
	type: 'telegram_channel'
	target: string
}

export interface ICheckedRequirement extends Requirement {
	isSatisfied: boolean
}
