export const queryMyPublishIdsGql = /* GraphQL */ `
  query MyPublishes {
    me {
      experiences {
        id
      }
      salary_work_times {
        id
      }
    }
  }
`;
