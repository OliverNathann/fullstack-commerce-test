const { ApolloServer, gql } = require('apollo-server');

let products = [
  { id: "1", name: "Laptop Dummy", category: "Electronics", price: 15000000 },
  { id: "2", name: "Mouse Dummy", category: "Electronics", price: 150000 }
];

const typeDefs = gql`
  type Product {
    id: ID!
    name: String!
    category: String!
    price: Float!
    description: String
  }

  input ProductInput {
    name: String!
    category: String!
    price: Float!
    description: String
  }

  input ProductFilter {
    name: String
    category: String
  }

  type Query {
    product(id: ID!): Product
    products(filter: ProductFilter): [Product]
  }

  type Mutation {
    createProduct(input: ProductInput!): Product
    updateProduct(id: ID!, input: ProductInput!): Product
    deleteProduct(id: ID!): Boolean
  }
`;

const resolvers = {
  Query: {
    product: (_, { id }) => {
      return products.find(p => p.id === id);
    },
    products: (_, { filter }) => {
      if (filter) {
         return products.filter(p => 
             (!filter.name || p.name.toLowerCase().includes(filter.name.toLowerCase())) &&
             (!filter.category || p.category === filter.category)
         );
      }
      return products;
    },
  },
  Mutation: {
    createProduct: (_, { input }) => {
      const newProduct = { 
        id: String(Date.now()), 
        ...input 
      };
      
      products.push(newProduct);
      
      console.log("Product Added:", newProduct); 
      return newProduct;
    },
    updateProduct: (_, { id, input }) => {
       const index = products.findIndex(p => p.id === id);
       if (index === -1) return null;
       products[index] = { ...products[index], ...input };
       return products[index];
    },
    deleteProduct: (_, { id }) => {
       const initialLength = products.length;
       products = products.filter(p => p.id !== id);
       return products.length < initialLength;
    }
  },
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`🚀 GraphQL Server ready at ${url}`);
});