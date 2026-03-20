import { v4 as uuidv4 } from 'uuid'

export interface MemberInput {
  name: string
}

export interface Member {
  id: string
  name: string
}

export function createMember(input: MemberInput): Member {
  if (!input.name || input.name.trim() === '') {
    throw new Error('name is required')
  }

  return {
    id: uuidv4(),
    name: input.name.trim(),
  }
}

export const Member = {
  create: createMember,
}
