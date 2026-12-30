import { ApolloClient, InMemoryCache, createHttpLink } from "@apollo/client";

// backend (nestar-api) bilan gaplashadigan mijoz
// No Subscription required for develop process
const httpLink = createHttpLink({
  uri: "http://localhost:3007/graphql", // nestar loyihangizdagi .env: PORT_API=3007
});

const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(), // kelgan javoblar xotirada saqlanadi
});

export default client;
