const fullName = (firstName, ...restargs) => {
    return `${firstName} ${restargs.join(" ")}`;
};
const superman = fullName("Clark", "Kent", "Jason", "Mark");
console.log(superman);
export {};
//# sourceMappingURL=arg_rest.js.map