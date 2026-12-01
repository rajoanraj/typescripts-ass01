
const multiplyValue = (value: number, multiplier?: number): number => {
  if (multiplier !== undefined) {
    return value * multiplier;
  } else {
    return value * 2;
  }
};

function processInput(value: string | number | boolean): string | number {
    if (typeof value === "string") {
        return value.trim().toLowerCase();
    }
    else if (typeof value === "number") {
        return value * 10;
    }
    else {
        return value ? "Active" : "Inactive";
    }
}

export {};


function formatCoordinate(
    coordinate: readonly [number, number, string]
): string {
    const [latitude, longitude, locationName] = coordinate;

    return `Location: ${locationName} (${latitude}, ${longitude})`;
}


export {};



function concatenateArrays<T>(...arrays: T[][]): T[] {
    return arrays.flat();
}


export {};


interface Course {
    title: string;
    students: number;
    isPublished: boolean;
}

function getPopularCourses(
    courses: Course[],
    minStudents: number
): Course[] {

    return courses.filter((course) => {
        return course.isPublished === true &&
               course.students >= minStudents;
    });

}

const courses: Course[] = [
    {
        title: "TypeScript Mastery",
        students: 120,
        isPublished: true
    },
    {
        title: "Draft Course",
        students: 200,
        isPublished: false
    },
    {
        title: "Basic HTML",
        students: 45,
        isPublished: true
    },
    {
        title: "Next.js Pro",
        students: 85,
        isPublished: true
    }
];


export {};


const pluckValues = <T, K extends keyof T>(item: T[], key: K): T[K][] => {
  return item.map((singleItem) => singleItem[key]);
};


class Employee {
  protected name: string;
  private baseSalary: number;

  constructor(name: string, baseSalary: number) {
    this.name = name;
    this.baseSalary = baseSalary;
  }

  getDetails(): string {
    return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
  }
}

class Manager extends Employee {
  private department: string;

  constructor(name: string, baseSalary: number, department: string) {
    super(name, baseSalary);
    this.department = department;
  }
  getRoleInfo(): string {
    return `Manager of ${this.department}: ${this.name}`;
  }
}

function validateAgeAsync(age: number): Promise<string> {
    return new Promise((resolve, reject) => {

        if (age >= 18) {
            setTimeout(() => {
                resolve("Access Granted");
            }, 1000);
        }
        else {
            reject(new Error("Access Denied: Must be 18 or older"));
        }

    });
}

validateAgeAsync(20)
    .then((result) => console.log(result))
    .catch((error) => console.log(error));

validateAgeAsync(15)
    .then((result) => console.log(result))
    .catch((error) => console.log(error));

export {};