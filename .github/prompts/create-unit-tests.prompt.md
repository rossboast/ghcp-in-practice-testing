---
name: create-unit-tests
description: Bootstrap unit test generation for a specific class, function or method, with a focus on core functionality, input validation, error handling, and side effects.
model: GPT-5.3-Codex
agent: agent
---

## Task

Analyze the selected class/function/method and generate focused unit tests that thoroughly validate its behavior.

## Test Generation Strategy

1. **Core Functionality Tests**
   - Test the main purpose/expected behavior
   - Verify return values with typical inputs
   - Test with realistic data scenarios

2. **Input Validation Tests**
   - Test with invalid input types
   - Test with null/undefined values
   - Test with empty strings/arrays/objects
   - Test boundary values (min/max, zero, negative numbers)

3. **Error Handling Tests**
   - Test expected exceptions are thrown
   - Verify error messages are meaningful
   - Test graceful handling of edge cases

4. **Side Effects Tests** (if applicable)
   - Verify external calls are made correctly
   - Test state changes
   - Validate interactions with dependencies

## Test Structure Requirements

- Use existing project testing framework and patterns
- Follow AAA pattern: Arrange, Act, Assert
- Write descriptive test names that explain the scenario
- Group related tests in describe/context blocks
- Mock external dependencies cleanly

Target function: ${input:function_name:Which function or method should be tested?}
Testing framework: ${input:framework:Which framework? (jest/vitest/mocha/pytest/rspec/etc)}

## Documentation Gap Detection

Before generating tests, compare any JSDoc comments or inline documentation against
the actual implementation. For any documented behaviour that is **not yet implemented**:
- Write a test that asserts the expected behaviour
- Add a comment: `// TODO: this test documents missing implementation`
- These tests are intentionally expected to fail until the code is fixed

## Guidelines

- Generate 5-8 focused test cases covering the most important scenarios
- Include realistic test data, not just simple examples
- Add comments for complex test setup or assertions
- Ensure tests are independent and can run in any order
- Focus on testing behavior, not implementation details
- Use mocking/stubbing for external dependencies, not for the function under test

Create tests that give confidence the function works correctly and help catch regressions.

## Output format

Follow this pattern for each unit test:

```typescript
describe('Book.create()', () => {
  it('should create a valid Book when all fields are correct', () => {
    const book = Book.create({ title: 'Dune', author: 'Herbert', isbn: '978-0', copiesTotal: 2, copiesAvailable: 1 })
    expect(book.title).toBe('Dune')
  })
})
```