---
url: "https://www.binaryintellect.net/articles/b91f622b-2fb3-42e0-96f5-d92836d5987c.aspx"
captured_at: "2026-11-30T15:29:33+00:00"
title: "Two Models of Distributed Communication | Bipin Joshi .NET"
domain: "binaryintellect-net"
---

![](https://www.binaryintellect.net/articles/content/images/T_DistributedComputing_06.jpg)

In the early 2000s, a developer designing a distributed .NET application faced a choice that depended largely on where the application would run and how its components needed to communicate.

If the application had to cross the internet, integrate with systems built on other platforms, or operate across network boundaries with restrictive firewall rules, the answer was often web services. ASMX, SOAP, and WSDL provided a standardized way to expose operations, describe service contracts, and exchange messages using protocols and formats that other platforms could understand.

If the application was going to live inside an enterprise network, communicating with other .NET components over a LAN, .NET Remoting was another option. Its TCP channel and binary formatter could offer efficient communication between managed applications, provided both ends understood the same .NET-specific object model and serialization format.

Both approaches were officially supported. Microsoft had produced both technologies, and both were documented and shipped with the .NET Framework. The usual guidance was straightforward enough: consider web services for communication across organizational and platform boundaries, and consider Remoting when communicating between .NET applications in a controlled environment where performance mattered.

This was a reasonable distinction based on deployment requirements. Yet beneath it lay a more fundamental architectural question. Should distributed communication be modeled as objects calling methods on other objects, or as services exchanging messages through defined contracts?

Microsoft's technologies supported both approaches. The industry was still working out which model should become the foundation for the next generation of distributed applications.

## What .NET Remoting was

.NET Remoting provided a mechanism for communicating with objects across application domains, processes, and machine boundaries. Where DCOM had extended COM across machines using a binary protocol and Windows-specific infrastructure, Remoting offered a managed alternative built around channels, formatters, and the .NET object system.

The channel determined how messages traveled between the communicating applications. The TCP channel used TCP sockets and was well suited to direct communication between compatible .NET endpoints. The HTTP channel used HTTP and could work more readily with network infrastructure configured to permit HTTP traffic. Neither channel was universally suitable for every deployment: TCP communication could cross a firewall when the necessary ports and rules were configured, while HTTP traffic could also be restricted by proxies, firewalls, or other network policies.

The formatter determined how objects and method-call information were represented in messages. The binary formatter produced a compact representation intended for .NET applications that understood the corresponding serialization format. The SOAP formatter represented remoting messages using SOAP and XML, but this did not make .NET Remoting equivalent to a standards-based web service. Remoting had its own object-oriented invocation model and remoting-specific expectations, which limited its suitability for general cross-platform interoperability.

The combination of channels and formatters gave Remoting considerable flexibility. Developers could select a transport and encoding appropriate to their environment. For an intranet application in which both endpoints were .NET applications, the TCP channel with binary formatting could be efficient, avoiding the HTTP and XML overhead associated with many SOAP-based communication paths.

The programming model followed .NET's object system. A remotable object could be exposed by reference or transferred by value. These were two different ways of crossing a boundary, and the distinction mattered because they gave the client fundamentally different relationships with the object it received.

## The seam in the abstraction

Marshal-by-reference kept the actual object on the server. The client received a transparent proxy that represented the remote object locally. When the client invoked a method through that proxy, Remoting arranged for the call to be transmitted to the server, where the actual object handled it and returned a result.

Conceptually, this resembled ordinary object-oriented programming. The client held something that looked like an object and invoked its methods, while the communication infrastructure concealed much of the machinery required to reach the remote instance. The proxy made the remote object accessible, but it did not eliminate the network boundary or the consequences of crossing it.

Marshal-by-value worked differently. An object marked as serializable could be serialized and transmitted to the client, where it was reconstructed as a local instance. The client received a copy of the object's state rather than a transparent reference to the original instance. Changes made to that local copy did not automatically change the original object on the server.

Consider a client that receives a serializable object containing a customer's details. The client changes the customer's address on its local copy. Unless the application explicitly sends that change back through another operation, the server's original object remains unchanged. The copy is independent of its source from the moment it is reconstructed on the receiving side.

This was not a flaw in marshal-by-value. It was the intended behavior. The problem arose when developers assumed that an object received across a boundary would behave like a local reference to the original object.

The distinction between local and remote behavior was fundamental. A local method call ordinarily involves neither network latency nor the possibility of a connection failing midway through an operation. A remote call can be delayed, interrupted, or fail after the server has performed work but before the client receives the response. Remote objects may look like local objects in code, but the underlying execution model is different.

Remoting made remote interaction more convenient. It did not make the network disappear. The seam remained, and applications that ignored it were more likely to encounter unexpected behavior when deployed outside the development environment.

## What web services were doing differently

ASMX web services made a different set of trade-offs and reflected a different way of thinking about distributed applications.

Where Remoting offered a configurable channel and formatter architecture, ASMX centered on HTTP and XML-based messaging. Developers did not select a TCP channel or a binary formatter for an ASMX service. Instead, they exposed operations through a web service endpoint, and the framework handled the conversion between method parameters, return values, and SOAP messages.

This approach made deployment and interoperability more straightforward in many scenarios. An ASMX service could be consumed by applications built on different platforms, provided those applications supported the relevant SOAP protocols and data types. Its HTTP-based communication was also often easier to accommodate in enterprise network environments than a dedicated TCP endpoint, although HTTP alone did not guarantee that every firewall or proxy would permit the traffic.

The programming model was simpler in another important respect. An ASMX service was not intended to expose a distributed object with an identity and lifecycle that clients could treat as a remote counterpart of a local object. It exposed a set of operations. The `[WebMethod]` attribute marked a method for exposure as a web service operation, while the framework handled message serialization and deserialization.

The client might still invoke a generated proxy method using familiar method-call syntax. But the communication contract was expressed through service operations and the data exchanged between them, rather than through the assumption that a remote object should behave like a local one.

This distinction was significant. The syntax of a method call could conceal two very different models: one in which the client interacted with a remote object through a proxy, and another in which the client sent a message requesting that a service operation be performed.

The latter approach placed greater emphasis on explicit contracts and interoperable messages. It did not remove all complexity, but it provided a useful foundation for communication across organizational and technological boundaries.

## The choice that was not always straightforward

Microsoft's guidance that both technologies had their place was reasonable. Remoting could provide efficient communication between compatible .NET applications in a controlled environment. ASMX could provide a more interoperable service interface for applications that needed to communicate across platforms or organizational boundaries.

The difficulty emerged when an application's requirements changed. An internal service might later need to be consumed by a business partner. A system that initially operated entirely within a corporate network might eventually need to expose selected functionality externally. A decision based on the original deployment environment could become a constraint when the application evolved.

Changing the communication mechanism was not necessarily impossible, but it could require changes to the service interface, client proxies, serialization behavior, deployment configuration, and error handling. The two technologies were not interchangeable implementations of a single contract.

The deeper distinction was architectural. Remoting carried forward the distributed-object approach that COM and DCOM had popularized. ASMX emphasized service operations and message exchange. Both could support useful applications, but they encouraged developers to think differently about the boundaries between components.

This was not necessarily evidence that Microsoft was internally arguing about which technology was correct. It reflected a period in which different requirements encouraged different architectural choices, and the industry had not yet converged on one programming model for all forms of distributed communication.

For a time, both approaches remained part of the .NET developer's toolkit. The challenge was not simply deciding which technology was faster or easier to configure. It was understanding what kind of boundary the application needed to establish and what assumptions its communication model would impose on the systems at either end.

## What happened to Remoting

.NET Remoting remained part of the .NET Framework for many years. Applications built on it continued to run in environments that retained the relevant framework versions, and some long-lived enterprise systems continued to depend on it long after newer communication technologies became available.

Its position changed as the .NET platform evolved. .NET Remoting was not carried forward as a supported general-purpose remoting solution in modern .NET. Developers building new applications needed other mechanisms for communication across process and machine boundaries.

Windows Communication Foundation, or WCF, provided one alternative for many of the scenarios Remoting had served. Its NetTcpBinding, for example, supported communication between compatible applications over TCP within a unified service programming model. WCF also supported other transports and messaging approaches, allowing developers to choose communication mechanisms without adopting a separate programming framework for every scenario.

However, WCF was not a drop-in replacement for every Remoting application. Applications that depended on transparent remote object references, particular activation mechanisms, or specific serialization behavior could require substantial redesign. Other scenarios could be better served by HTTP APIs, messaging systems, or application-specific protocols.

Remoting's legacy therefore did not disappear at a single moment. Some applications migrated, some were rewritten, and others continued running on the .NET Framework. The important change was that Remoting no longer formed part of the supported communication model for modern .NET development.

## The arrival of WCF

Windows Communication Foundation emerged with an ambitious promise: bring several approaches to connected application development under a common programming model.

For developers who had already learned COM, DCOM, ASMX, and Remoting, another framework meant another set of concepts to understand. There were understandable reasons to be cautious. New technologies often promised to simplify what came before, but adopting them could involve new configuration systems, different programming models, and migration work whose cost depended heavily on the existing application.

WCF nevertheless represented a substantial attempt at unification. It brought service contracts, operation contracts, endpoints, and configurable communication mechanisms into a common framework. SOAP-based web services, TCP communication, named pipes, and message queuing could be supported through different bindings and configurations. Additional capabilities addressed concerns such as security, reliable messaging, and transactions.

One useful way to understand WCF was through the combination of address, binding, and contract, commonly abbreviated as ABC. The address identified where a service endpoint could be reached. The binding described how communication would take place, including transport and protocol choices. The contract described the operations and data the service exposed.

This model offered a coherent way to separate what a service promised from where it lived and how messages traveled to it. In principle, changing the binding could change the communication mechanism without requiring the service contract itself to be redesigned, provided the new configuration supported the same contract and requirements.

Yet unification had a cost. A framework designed to support different transports, encodings, security modes, reliability features, and enterprise requirements necessarily exposed many concepts and configuration options. The flexibility was real, but so was the learning curve. Developers could spend considerable time understanding bindings, behaviors, endpoints, and configuration before they had solved the business problem that brought them to the framework.

WCF was not simply a mistake or an unnecessary complication. It addressed genuine enterprise requirements and provided a powerful service-oriented architecture for the applications of its time. Its complexity reflected, in part, the range of problems it was designed to solve.

At the same time, a different set of ideas about distributed communication was gaining ground. Web APIs, simpler HTTP-based interactions, and lightweight service contracts increasingly appealed to developers who wanted to expose application functionality without adopting a large communication framework.

The tension was no longer just between remote objects and web services. It was becoming a question of how much infrastructure a distributed application needed, which capabilities should be built into a common framework, and which should remain optional choices at the application level.

**In Part 6, we follow WCF to its full expression: the protocols and specifications it implemented, the enterprise integration problems it addressed, and the point at which the pursuit of completeness began to feel like a burden.**

That’s all for now. May your intention be clear and your mind be still. With this quiet wish, I rest my pen and return to the silence.
