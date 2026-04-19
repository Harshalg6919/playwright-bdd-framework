export interface TestUser {
  username: string;
  password: string;
}

export const testUsers: Record<string, TestUser> = {
  standard_user:            { username: 'standard_user',            password: 'secret_sauce' },
  locked_out_user:          { username: 'locked_out_user',          password: 'secret_sauce' },
  problem_user:             { username: 'problem_user',             password: 'secret_sauce' },
  performance_glitch_user:  { username: 'performance_glitch_user',  password: 'secret_sauce' },
};

export const baseUrl = 'https://www.saucedemo.com';
