---
title: "Two Models of Distributed Communication"
date: '2026-11-30T15:26:45+00:00'
category: webclip
draft: true
audit_verdict: "red"
summary: 'Explains how .NET Remoting and ASMX web services embodied different models of distributed communication, how WCF tried to unify them, and why Remoting faded in modern .NET.'
tags: ["dotnet", "distributed-systems", "web-services", "wcf"]
has_commentary: false
generated_by: "openai/gpt-5.1"
sources:
  - title: "Two Models of Distributed Communication | Bipin Joshi .NET"
    url: "https://www.binaryintellect.net/articles/b91f622b-2fb3-42e0-96f5-d92836d5987c.aspx"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-11/binaryintellect-net--two-models-of-distributed-communication-dotnet.md"
    kind: repo
---

In the early 2000s, .NET developers typically chose between web services and .NET Remoting based on deployment and interoperability needs. Web services (ASMX, SOAP, WSDL) suited internet-facing or cross-platform scenarios, while Remoting targeted intra-enterprise .NET-to-.NET communication where performance and control over channels and formatters mattered. Beneath this guidance was a deeper architectural split between treating distributed communication as remote object calls or as service operations exchanging messages through explicit contracts.

Over time, .NET Remoting stayed in the framework but was not carried into modern .NET as a general-purpose solution. Windows Communication Foundation (WCF) emerged to unify several communication styles using the ABC model of address, binding, and contract, covering TCP, HTTP, queues, and more. WCF addressed real enterprise concerns but introduced significant conceptual and configuration complexity. Meanwhile, simpler HTTP APIs and lightweight contracts grew more popular, shifting the discussion from object vs service models to how much communication infrastructure applications should adopt.

## Reading notes

- Early .NET distributed design often hinged on where the application would run and how components needed to communicate.
- Web services using ASMX, SOAP, and WSDL offered standardized contracts and message formats for crossing the internet, integrating with other platforms, and working across restrictive network boundaries.
- .NET Remoting targeted scenarios inside an enterprise network, using TCP and a binary formatter for efficient communication between managed .NET applications sharing the same object model.
- Official guidance suggested using web services across organizational or platform boundaries and Remoting for performant communication between .NET apps in controlled environments.
- Behind this guidance was a fundamental choice between modeling distributed systems as remote objects or as services that exchange messages through defined contracts.

- .NET Remoting enabled communication across application domains, processes, and machines using channels and formatters tied to the .NET object system.
- The TCP channel relied on sockets for direct communication between compatible endpoints, while the HTTP channel leveraged HTTP but still faced potential restrictions from proxies and firewalls.
- The binary formatter produced compact, .NET-specific serialized representations, whereas the SOAP formatter emitted XML-based SOAP messages without making Remoting equivalent to interoperable web services.
- Remoting’s object-oriented invocation model and assumptions limited its general cross-platform interoperability even when SOAP formatting was used.
- Channels and formatters could be combined to fit deployment needs, with TCP plus binary formatting favoring intranet scenarios that wanted to avoid HTTP and XML overhead.

- The Remoting programming model aligned with .NET objects, exposing types either by reference or by value, each leading to very different client relationships.
- Marshal-by-reference kept the object on the server and returned a transparent proxy to the client, which then invoked methods that Remoting routed to the server instance.
- This pattern resembled local object-oriented calls in syntax but still involved network latency, failures, and other remote-specific conditions.
- Marshal-by-value serialized a marked object and reconstructed it on the client, giving the client a copy whose state diverged from the server unless changes were explicitly sent back.
- The customer-details example illustrates that updating the local copy does not alter the server object unless another operation transmits the change.
- Marshal-by-value behaved as designed; problems arose when developers assumed that received objects would mirror local reference semantics.
- The gap between local and remote semantics was central: local calls usually lack network latency and partial failures, whereas remote calls can be delayed, interrupted, or fail after work is done.
- Remoting improved convenience for remote interaction but never removed the underlying boundary, and ignoring that seam led to unexpected behavior in real deployments.

- ASMX web services embodied a different mindset, centering on HTTP and XML instead of configurable channels and formatters.
- In ASMX, developers exposed operations via endpoints while the framework mapped method parameters and return values to SOAP messages, rather than choosing transports and formatters directly.
- This model made interoperability easier as long as clients understood SOAP and the relevant data types, and HTTP traffic often fit existing enterprise network policies more easily than custom TCP endpoints.
- ASMX did not aim to expose distributed objects with identity and lifecycle; it focused on exposing operations annotated with `[WebMethod]`.
- Client code could still call generated proxies using method syntax, but the contract was defined by operations and data exchange, not by the expectation that a remote object acted like a local one.
- Similar method-call syntax could thus hide two models: proxying a remote object versus sending a message to request a service operation.
- The service-oriented approach emphasized explicit contracts and interoperable messages, giving a practical base for cross-organization and cross-technology communication.

- Microsoft’s view that Remoting and ASMX each had valid use cases fit the variety of scenarios developers faced at the time.
- Problems surfaced when systems evolved: a service initially internal to a network might later need to be consumed by external partners or exposed beyond corporate boundaries.
- Choosing a communication mechanism based solely on the initial environment could later constrain the system when requirements expanded.
- Switching mechanisms often required revisiting service interfaces, proxies, serialization, deployment, and error-handling behavior because Remoting and ASMX were not interchangeable implementations of a single model.
- Architecturally, Remoting extended the distributed-object lineage of COM and DCOM, while ASMX emphasized service operations and message exchange, encouraging different ways of thinking about component boundaries.
- This divergence reflected a broader industry phase in which no single programming model had yet dominated all distributed communication scenarios.
- For a period, both technologies coexisted and developers had to reason not only about performance and configuration, but about the type of boundary and assumptions each model imposed on interacting systems.

- .NET Remoting stayed in the .NET Framework for many years, with some enterprise systems continuing to rely on it as long as the required framework versions remained in use.
- As the platform advanced, Remoting was not brought into modern .NET as a supported, general-purpose remoting option, pushing new development toward other mechanisms.
- WCF’s NetTcpBinding covered some scenarios where Remoting had been popular, providing TCP-based communication inside a unified service model.
- WCF also supported multiple transports and messaging patterns, aiming to avoid separate frameworks for each communication need.
- Despite overlaps, WCF was not a seamless drop-in replacement; features like transparent remote references, specific activation patterns, or particular serialization behaviors could require significant redesign.
- Other situations were better served by HTTP APIs, messaging infrastructures, or bespoke protocols, so Remoting’s disappearance was gradual rather than abrupt.
- The key shift was that Remoting no longer represented the supported model for communication in modern .NET development.

- WCF arrived promising to unify several connected-application approaches in a single programming model.
- Developers already familiar with COM, DCOM, ASMX, and Remoting faced yet another conceptual stack to learn, and were understandably cautious about adopting it.
- WCF introduced service contracts, operation contracts, endpoints, and configurable communication mechanisms into one framework, covering SOAP, TCP, named pipes, and message queuing with various bindings.
- It incorporated features for security, reliable messaging, and transactions that addressed common enterprise integration needs.
- The ABC triad—address, binding, contract—provided a way to separate where a service lives, how it communicates, and what it offers.
- In principle, changing the binding could change transport and protocols without redesigning the service contract, as long as the new setup satisfied the same requirements.
- This flexibility increased complexity: the breadth of transports, encodings, security modes, and reliability options gave WCF a steep learning curve.
- Developers often had to invest considerable effort in understanding bindings, behaviors, endpoints, and configuration before moving on to business logic.
- WCF tackled real enterprise problems and offered a powerful service-oriented architecture for its era, with its complexity partly reflecting the range of scenarios it addressed.
- At the same time, simpler HTTP-based web APIs and lightweight contracts gained traction among teams that wanted to publish capabilities without embracing a large communication framework.
- The discussion evolved beyond remote objects versus web services into a broader question about how much shared infrastructure distributed applications should adopt and which capabilities belonged in a common framework versus in application-level choices.

- The article signals a continuation in Part 6, which will explore WCF’s protocols, the enterprise integration issues it handled, and the point at which its pursuit of completeness began to feel burdensome.
- The closing remarks express a personal, reflective sign-off that contrasts the technical depth of the article with a quiet wish for clarity and stillness.
