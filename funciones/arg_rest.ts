
    const fullName = (firstName:string, ...restargs: string[]): string => {
        return `${firstName} ${restargs.join(" ")}`;
    }

    const superman = fullName("Clark", "Kent", "Jason", "Mark");

console.log(superman);
