// Unused utilities file for SonarQube detection
export const unusedImport = "This import is never used";

export function unusedFunction() {
  return "This function is never called";
}

export class UnusedClass {
  private unusedProperty = "This property is never accessed";
  
  public unusedMethod() {
    return "This method is never called";
  }
}

export const unusedConstant = "This constant is never used";

export interface UnusedInterface {
  unusedField: string;
}

export type UnusedType = string | number;

export enum UnusedEnum {
  VALUE1 = "value1",
  VALUE2 = "value2",
  VALUE3 = "value3"
}

// Dead code that will never be reached
export function deadCodeFunction() {
  if (false) {
    return "This code will never execute";
  }
  return "This is reachable";
}

// Unused variable
const unusedVariable = "This variable is never used";

// Magic numbers
export const MAGIC_NUMBER_1 = 42;
export const MAGIC_NUMBER_2 = 1337;
export const MAGIC_NUMBER_3 = 999;
export const MAGIC_NUMBER_4 = 12345;
export const MAGIC_NUMBER_5 = 67890;

// Hardcoded strings
export const HARDCODED_STRING_1 = "This is a hardcoded string";
export const HARDCODED_STRING_2 = "Another hardcoded string";
export const HARDCODED_STRING_3 = "Yet another hardcoded string";
export const HARDCODED_STRING_4 = "More hardcoded strings";
export const HARDCODED_STRING_5 = "Even more hardcoded strings";

// Duplicate code blocks
export function duplicateFunction1() {
  const result = [];
  for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) {
      result.push(i * 2);
    } else {
      result.push(i * 3);
    }
  }
  return result;
}

export function duplicateFunction2() {
  const result = [];
  for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) {
      result.push(i * 2);
    } else {
      result.push(i * 3);
    }
  }
  return result;
}

export function duplicateFunction3() {
  const result = [];
  for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) {
      result.push(i * 2);
    } else {
      result.push(i * 3);
    }
  }
  return result;
}

// Complex function with high cyclomatic complexity
export function complexFunction(param1: any, param2: any, param3: any): any {
  if (param1) {
    if (param2) {
      if (param3) {
        if (param1.length > 0) {
          if (param2.length > 0) {
            if (param3.length > 0) {
              if (param1.includes('test')) {
                if (param2.includes('test')) {
                  if (param3.includes('test')) {
                    if (param1.startsWith('a')) {
                      if (param2.startsWith('b')) {
                        if (param3.startsWith('c')) {
                          if (param1.endsWith('z')) {
                            if (param2.endsWith('y')) {
                              if (param3.endsWith('x')) {
                                if (param1.match(/pattern/)) {
                                  if (param2.match(/pattern/)) {
                                    if (param3.match(/pattern/)) {
                                      return "Complex result";
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  return null;
}

// Security vulnerability - SQL injection potential
export function vulnerableFunction(userInput: string): string {
  const query = `SELECT * FROM users WHERE name = '${userInput}'`;
  return query;
}

// Security vulnerability - XSS potential
export function xssVulnerableFunction(userInput: string): string {
  return `<div>${userInput}</div>`;
}

// Security vulnerability - Command injection
export function commandInjectionVulnerable(userInput: string): string {
  return `ls -la ${userInput}`;
}

// Performance issue - inefficient algorithm
export function inefficientSort(arr: number[]): number[] {
  // Bubble sort - O(n^2) complexity
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}

// Memory leak potential
export function memoryLeakFunction() {
  const largeArray = [];
  for (let i = 0; i < 1000000; i++) {
    largeArray.push(new Array(1000).fill('data'));
  }
  return largeArray;
}

// Unhandled promise rejection
export function unhandledPromise(): Promise<any> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject(new Error('Unhandled rejection'));
    }, 1000);
  });
}

// Potential null pointer exception
export function nullPointerFunction(obj: any): string {
  return obj.property.subProperty.value;
}

// Potential undefined access
export function undefinedAccessFunction(obj: any): string {
  return obj.undefinedProperty.someMethod();
}

// Inconsistent naming convention
export const inconsistent_naming = "snake_case";
export const InconsistentNaming = "PascalCase";
export const inconsistentNaming = "camelCase";

// Long parameter list
export function longParameterList(
  param1: string,
  param2: string,
  param3: string,
  param4: string,
  param5: string,
  param6: string,
  param7: string,
  param8: string,
  param9: string,
  param10: string,
  param11: string,
  param12: string,
  param13: string,
  param14: string,
  param15: string,
  param16: string,
  param17: string,
  param18: string,
  param19: string,
  param20: string
): string {
  return param1 + param2 + param3 + param4 + param5;
}

// Deep nesting
export function deepNestingFunction(data: any): any {
  if (data) {
    if (data.items) {
      if (data.items.length > 0) {
        if (data.items[0]) {
          if (data.items[0].properties) {
            if (data.items[0].properties.length > 0) {
              if (data.items[0].properties[0]) {
                if (data.items[0].properties[0].value) {
                  if (data.items[0].properties[0].value.type) {
                    if (data.items[0].properties[0].value.type === 'string') {
                      if (data.items[0].properties[0].value.content) {
                        if (data.items[0].properties[0].value.content.length > 0) {
                          if (data.items[0].properties[0].value.content[0]) {
                            if (data.items[0].properties[0].value.content[0].text) {
                              return data.items[0].properties[0].value.content[0].text;
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  return null;
}

// Empty catch block
export function emptyCatchBlock(): void {
  try {
    throw new Error('Test error');
  } catch (error) {
    // Empty catch block - SonarQube will flag this
  }
}

// Suppressed warning
export function suppressedWarning(): void {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const unusedVar = 'This variable is unused but warning is suppressed';
}

// TODO comment
export function todoFunction(): void {
  // TODO: Implement this function
  // FIXME: This needs to be fixed
  // HACK: This is a hack
  // NOTE: This is a note
  // XXX: This is marked for attention
}

// Console.log in production code
export function consoleLogFunction(): void {
  console.log('This should not be in production code');
  console.error('This should not be in production code');
  console.warn('This should not be in production code');
  console.info('This should not be in production code');
  console.debug('This should not be in production code');
}

// Debugger statement
export function debuggerFunction(): void {
  debugger; // This should not be in production code
}

// Alert in production code
export function alertFunction(): void {
  alert('This should not be in production code');
}

// Confirm in production code
export function confirmFunction(): void {
  confirm('This should not be in production code');
}

// Prompt in production code
export function promptFunction(): void {
  prompt('This should not be in production code');
}

// Eval usage
export function evalFunction(code: string): any {
  return eval(code); // This is dangerous and should not be used
}

// Function with too many lines
export function tooManyLinesFunction(): string {
  let result = '';
  result += 'Line 1\n';
  result += 'Line 2\n';
  result += 'Line 3\n';
  result += 'Line 4\n';
  result += 'Line 5\n';
  result += 'Line 6\n';
  result += 'Line 7\n';
  result += 'Line 8\n';
  result += 'Line 9\n';
  result += 'Line 10\n';
  result += 'Line 11\n';
  result += 'Line 12\n';
  result += 'Line 13\n';
  result += 'Line 14\n';
  result += 'Line 15\n';
  result += 'Line 16\n';
  result += 'Line 17\n';
  result += 'Line 18\n';
  result += 'Line 19\n';
  result += 'Line 20\n';
  result += 'Line 21\n';
  result += 'Line 22\n';
  result += 'Line 23\n';
  result += 'Line 24\n';
  result += 'Line 25\n';
  result += 'Line 26\n';
  result += 'Line 27\n';
  result += 'Line 28\n';
  result += 'Line 29\n';
  result += 'Line 30\n';
  result += 'Line 31\n';
  result += 'Line 32\n';
  result += 'Line 33\n';
  result += 'Line 34\n';
  result += 'Line 35\n';
  result += 'Line 36\n';
  result += 'Line 37\n';
  result += 'Line 38\n';
  result += 'Line 39\n';
  result += 'Line 40\n';
  result += 'Line 41\n';
  result += 'Line 42\n';
  result += 'Line 43\n';
  result += 'Line 44\n';
  result += 'Line 45\n';
  result += 'Line 46\n';
  result += 'Line 47\n';
  result += 'Line 48\n';
  result += 'Line 49\n';
  result += 'Line 50\n';
  return result;
}
