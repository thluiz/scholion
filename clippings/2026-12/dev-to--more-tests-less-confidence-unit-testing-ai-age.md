---
url: "https://dev.to/gramli/more-tests-less-confidence-unit-testing-in-the-ai-age-40gp"
captured_at: "2026-12-21T14:36:35+00:00"
title: "More Tests, Less Confidence: Unit Testing in the AI Age"
domain: "dev-to"
---

Recently, I've seen a few posts about unit testing in the AI age, and I've also spoken with several fellow developers about AI-generated unit tests. All of these discussions seem to lead to the same question: Does it still make sense to have so many unit tests, or should we move towards higher-level testing?

Yeah, we still need unit tests, but I'm not convinced we need as many of them as we currently generate.

With AI, we can generate dozens of unit tests within minutes, but how much thought do we actually put into them?

I've seen multiple cases where an AI agent was asked to generate unit tests, but when those tests failed, it modified the original algorithm instead of fixing the tests themselves.

Another thing I've noticed is that when an agent iterates over failing tests, it tends to build messy code on top of already messy code instead of throwing it away and starting again. Of course, this isn't exclusive to unit testing. The same thing happens when generating algorithms or business logic.

So, what's the actual value of these AI-generated unit tests? And does it still make sense to enforce strict code coverage targets?

Don't get me wrong. I still believe unit tests make sense for certain parts of our codebase, such as complex algorithms, extension methods, or isolated business rules. They're also valuable when fixing bugs and ensuring that those bugs don't reappear in the future.

But code coverage alone doesn't tell us how well our application is actually tested.

Perhaps we should shift our focus from the number of tests and the percentage of code covered to the behavior we actually want to verify.

But the question is at what level should we do that? Should we test individual classes with fewer mocked dependencies, entire components, or move even higher towards integration tests?

## [](#testing-implementation-details)Testing Implementation Details

Unit tests can test both behavior and implementation details. But should they?

Testing implementation details is certainly not a problem introduced by AI. We, as developers, have been doing it for years. Sometimes intentionally, sometimes simply because mocking dependencies and verifying method calls is an easy way to write a test.

In some cases, verifying how something is implemented is just as important as verifying the result itself.

The problem arises when we start testing implementation details that have no real significance from a business or technical perspective.

To illustrate this, let's take a look at the following unit test:  

```
[Fact]
public void PlaceOrder_ShouldChargeDiscountedAmountOnce()
{
    // Arrange
    var paymentGateway = new Mock<IPaymentGateway>();

    var service = new OrderService(
        new DiscountCalculator(),
        paymentGateway.Object);

    // Act
    var result = service.PlaceOrder([100m, 200m]);

    // Assert
    Assert.Equal(270m, result);

    paymentGateway.Verify(
        x => x.Charge(270m), Times.Once());

    paymentGateway.VerifyNoOtherCalls();
}
```

Enter fullscreen mode Exit fullscreen mode

In this particular example, verifying that the payment gateway is called exactly once makes perfect sense. We certainly don't want to charge our customers twice.

However, in other unit tests, similar assertions, such as verifying the exact number of method calls or ensuring that no other methods are called, may simply be testing implementation details rather than meaningful behavior.

With AI, we can now generate these kinds of tests at a scale that would previously have required a significant amount of developer effort. But just because we can generate them doesn't mean we should.

And then, when we refactor our code and have thousands of unit tests tied to implementation details, AI will potentially need to modify many of them, even though the actual business behavior hasn't changed.

Sure, AI can do that for us, but someone still needs to review those changes.

## [](#false-sense-of-confidence)False Sense of Confidence

Nowadays, we can achieve 80–100% code coverage quite easily with a single prompt. Our SonarQube dashboard shows an amazing green number of 100% coverage, but are we actually more confident? Not necessarily.

To be honest, enforcing 60% or even 80% unit test coverage has never made much sense to me, even before AI. When achieving a specific coverage percentage becomes the goal, we often end up testing unnecessary implementation details, writing poorly designed assertions, or generating test cases without properly considering the business requirements.

Let's take a look at a simple example. Our business requirement says that orders of $100 or more qualify for free shipping.  

```
public decimal CalculateShipping(decimal orderTotal)
{
    return orderTotal > 100m ? 0m : 10m;
}
```

Enter fullscreen mode Exit fullscreen mode

An AI agent generating unit tests based on the existing implementation could produce something like this:  

```
[Theory]
[InlineData(50, 10)]
[InlineData(99, 10)]
[InlineData(100, 10)]
[InlineData(101, 0)]
[InlineData(150, 0)]
public void CalculateShipping_ReturnsExpectedFee(
    decimal orderTotal,
    decimal expectedFee)
{
    Assert.Equal(
        expectedFee,
        CalculateShipping(orderTotal));
}
```

Enter fullscreen mode Exit fullscreen mode

Yet, not only have we failed to detect a bug, we've actually written a unit test that protects it. If someone fixes the implementation to match the business requirement, our test will fail.

Of course, a developer could make exactly the same mistake. AI just makes it much easier to generate hundreds of such tests without properly considering what we're actually supposed to verify.

All of this leads to another question: **Are we generating tests because they provide value or simply because we can?**

I think we're increasingly doing the latter, and in some cases, we're doing more harm than good by introducing:

*   Additional code review overhead.
*   Increased test maintenance costs.
*   Unnecessary complexity in the codebase.

Writing tests has become significantly cheaper, but maintaining them hasn't necessarily become cheaper at the same rate.

## [](#the-right-level-of-testing)The Right Level of Testing

First, let's take a general look at the different types of tests we have from an API service perspective:

[![Type of tests](https://media2.dev.to/dynamic/image/width=800%2Cheight=%2Cfit=scale-down%2Cgravity=auto%2Cformat=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fe55ltez8y31akiz3iqms.png)](https://media2.dev.to/dynamic/image/width=800%2Cheight=%2Cfit=scale-down%2Cgravity=auto%2Cformat=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fe55ltez8y31akiz3iqms.png)

Of course, the boundaries between these testing levels are not always strictly defined, and terminology may vary between teams and projects. But generally, we can categorize tests like this.

### [](#unit-testing)Unit Testing

Unit tests have always been relatively fast to write, and with AI, we can now generate them even faster, potentially covering every line of our code.

However, now that code generation has become so cheap, I'm not convinced that isolated unit tests are still the best place to concentrate most of our testing effort.

I would still use them for isolated algorithms, extension methods, or complex calculations, but I would definitely avoid generating tests for implementation details unless they provide actual value.

For example, consider a simple extension method that formats a bank account number where the unit test could look like this:  

```
[Theory]
[InlineData(null, 123456789L, 800, "123456789/0800")]
[InlineData(19, 123456789L, 800, "19-123456789/0800")]
public void FormatToAccountNumber_ShouldFormatBankAccount(
    int? prefix,
    long number,
    int bankCode,
    string expected)
{
    var account = number.FormatToAccountNumber(prefix, bankCode);

    Assert.Equal(expected, account);
}
```

Enter fullscreen mode Exit fullscreen mode

Simple, readable, fast, and with a clearly defined purpose. This is exactly the kind of code where I still see significant value in unit testing.

### [](#component-testing)Component Testing

Component testing could actually be a good direction to move towards in the AI age.

Instead of testing every class in isolation, we can test multiple collaborating classes together, replacing external dependencies with test doubles where appropriate and focusing our assertions on meaningful business behavior.

This could also make our tests easier to understand and review because, instead of trying to understand individual implementation details, we are reviewing entire business scenarios.

For example, let's consider a successful order placement scenario in which a discount is applied, the payment is processed, and the paid order is persisted.  

```
[Fact]
public void PlaceOrder_WhenPaymentApproved_ShouldSavePaidOrder()
{
    // Arrange
    var paymentGateway = new Mock<IPaymentGateway>();
    var orderRepository = new Mock<IOrderRepository>();

    paymentGateway
        .Setup(x => x.Charge(270m))
        .Returns(true);

    var service = new OrderService(
        new OrderValidator(),
        new DiscountCalculator(),
        paymentGateway.Object,
        orderRepository.Object);

    // Act
    var result = service.PlaceOrder([100m, 200m]);

    // Assert
    Assert.Equal(OrderStatus.Paid, result.Status);
    Assert.Equal(270m, result.Total);

    orderRepository.Verify(
        x => x.Save(It.Is<Order>(o =>
            o.Status == OrderStatus.Paid &&
            o.Total == 270m)),
        Times.Once());
}
```

Enter fullscreen mode Exit fullscreen mode

Here, we're using real implementations of our internal classes and replacing external dependencies with mocks.

We're not interested in how many times the validator or discount calculator is called, or in what order these operations are performed, as long as our business requirements are satisfied.

Instead of having several isolated unit tests verifying individual pieces of this functionality, we have a single test verifying their collaboration within a meaningful business scenario.

Of course, we would still need additional tests for scenarios such as rejected payments, invalid orders, or different discount rules. But the focus would be on business scenarios rather than individual classes.

### [](#integration-testing)Integration Testing

Integration testing is still an important part of our testing strategy. While component tests can give us confidence in our business logic, they cannot guarantee that our application interacts correctly with a real database, message broker, or external API.

However, I don't think we should move all our business scenarios to this level. If we can reliably test a business rule with a component test, there is no need to introduce additional infrastructure and execution overhead just to verify the same thing.

Unless, of course, you have a lot of business logic in your database, like many "nice" enterprise systems do.

### [](#endtoend-testing)End-to-End Testing

End-to-end tests provide confidence that our application works as a whole from the user's or consumer's perspective.

I would primarily use them for critical or frequently used business workflows rather than trying to cover every possible business scenario. They are generally more expensive to execute, maintain, and debug.

Even if AI makes generating these tests significantly easier, it doesn't eliminate the complexity of the environment in which they run.

For me, component testing seems to be the right level to cover most of our business scenarios in the AI age. It offers a good balance between confidence in our business logic, test maintainability, and the effort required to review AI-generated tests.

## [](#ai-agents-and-testing-instructions)AI Agents and Testing Instructions

Two or three years ago, we started writing prompts, skills, and instructions for AI to generate unit tests. I think it's time to revisit those instructions.

Our agents should no longer focus on achieving the highest possible code coverage with unit tests, but rather on covering meaningful business rules at the appropriate testing level.

So, how should we change the testing instructions for our agents, for example, in an `AGENTS.md` file?

I would start with the following rules:

*   Prioritize observable business behavior over implementation details.
*   Avoid unnecessary verification of method calls and internal interactions.
*   Avoid mocking internal dependencies unnecessarily.
*   Prefer component tests for covering business scenarios.
*   Cover meaningful edge cases instead of generating every possible combination of inputs.
*   Add regression tests when new bugs or previously overlooked scenarios are discovered. Our test suite will naturally grow over time.
*   Write isolated unit tests for algorithms, extension methods, and business rules with few or no dependencies.
*   Derive expected test outcomes from business requirements or documented behavior, not solely from the existing implementation. Report any ambiguity.

And perhaps one of the most important rules: **Never modify application code merely to make generated tests pass.**

If a generated test fails, the agent should first check whether the problem is in the test itself. If the test reveals a potential bug in the application code, the agent should report it rather than attempt to fix it without explicit approval. This keeps the agent focused on its original task and leaves the decision about application code changes to the developer.

These are the rules I would start with. Of course, every project is different, so feel free to adapt them to your own testing strategy.

## [](#conclusion)Conclusion

AI has made writing tests easier than ever, but knowing what to test is still an engineering problem.

More tests and higher code coverage don't necessarily translate into greater confidence in our software. We should focus on verifying meaningful business behavior, minimizing unnecessary coupling to implementation details, and choosing the right level of testing.

Perhaps the real opportunity in the AI age isn't to generate more tests, but to become more selective about which tests we generate.

I'm curious how other developers approach this. Has AI changed your testing strategy, or are you still following the same principles and coverage targets as before?
