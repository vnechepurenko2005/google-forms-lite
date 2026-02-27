import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

const typeDefs = `#graphql
  enum QuestionType {
    TEXT
    MULTIPLE_CHOICE
    CHECKBOX
    DATE
  }

  type Question {
    id: ID!
    type: QuestionType!
    text: String!
    options: [String!]
  }

  type Form {
    id: ID!
    title: String!
    description: String
    questions: [Question!]!
  }

  type Answer {
    questionId: ID!
    value: [String!]!
  }

  type Response {
    id: ID!
    formId: ID!
    answers: [Answer!]!
  }

  input QuestionInput {
    type: QuestionType!
    text: String!
    options: [String!]
  }

  input AnswerInput {
    questionId: ID!
    value: [String!]!
  }

  type Query {
    forms: [Form!]!
    form(id: ID!): Form
    responses(formId: ID!): [Response!]!
  }

  type Mutation {
    createForm(title: String!, description: String, questions: [QuestionInput]!): Form!
    submitResponse(formId: ID!, answers: [AnswerInput]!): Response!
  }
`;

let forms: any[] = [];
let responses: any[] = [];

const resolvers = {
  Query: {
    forms: () => forms,
    form: (_: any, { id }: { id: string }) => forms.find(f => f.id === id) || null,
    responses: (_: any, { formId }: { formId: string }) => responses.filter(r => r.formId === formId),
  },
  Mutation: {
    createForm: (_: any, { title, description, questions }: any) => {
      const newForm = {
        id: String(Date.now()),
        title,
        description,
        questions: questions.map((q: any, index: number) => ({
          ...q,
          id: `q-${Date.now()}-${index}`,
        })),
      };
      forms.push(newForm);
      return newForm;
    },
    submitResponse: (_: any, { formId, answers }: any) => {
      const newResponse = {
        id: String(Date.now()),
        formId,
        answers,
      };
      responses.push(newResponse);
      return newResponse;
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

startStandaloneServer(server, {
  listen: { port: 4000 },
}).then(({ url }) => {
  console.log(`The server is running! The GraphQL Playground is available at: ${url}`);
});