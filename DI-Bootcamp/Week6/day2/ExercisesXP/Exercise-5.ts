interface User {
    readonly id: number;
    name: string;
    email: string;


}

interface PremiumUser extends User {
    membershipLevel?: string;
}

function printUserDetails(user: PremiumUser): void {
    console.log("ID:", user.id);
    console.log("Name:", user.name);
    console.log("Email:", user.email);

    if (user.membershipLevel) {
        console.log("Membership:", user.membershipLevel);
    }
}

let user1: PremiumUser = {
    id: 1,
    name: "Ana",
    email: "ana@gmail.com",
    membershipLevel: "Gold"
};

let user2: PremiumUser = {
    id: 2,
    name: "David",
    email: "david@gmail.com"
};

printUserDetails(user1);
printUserDetails(user2);

