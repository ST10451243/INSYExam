use members_<ST10451243>

db.members.insertMany([
    {
        MemberName: "Debbie",
        MemberSurname: "Theart",
        MemberDOB: new Date("1980-03-17")
    },
    {
        MemberName: "Thomas",
        MemberSurname: "Duncan",
        MemberDOB: new Date("1976-08-12")
    }
])

// Finding what i inserted
db.members.find()


db.members.find({
    MemberDOB: { $gt: new Date("1979-01-12") }
})
