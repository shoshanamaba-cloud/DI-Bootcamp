type role = "admin" | "editor" | "viewer" | "guest" | "unknown" ;

function getAction(role: role): string {
    switch(role){
        case "admin":
            return `Manage users and settings`;
            break
        case "editor":
            return `Edit Content`;
            break
        case "viewer":
            return `View Content`;
            break
        case "guest":
            return `Limited Access`;
            break
        case "unknown": 
            return `Invalid Role`;
            break
        default:
            return `Invalid Role`;
    }
};

console.log(getAction("admin")); 
console.log(getAction("editor"));
console.log(getAction("viewer"));
console.log(getAction("guest")); 
console.log(getAction("unknown")); 
