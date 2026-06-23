function ProfileSnapshot() {
  return (
    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5 text-white">

      <h2 className="text-xl font-bold mb-4">
        Profile Snapshot
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <div>
          <p className="text-gray-400">Age</p>
          <p>22</p>
        </div>

        <div>
          <p className="text-gray-400">Occupation</p>
          <p>Student</p>
        </div>

        <div>
          <p className="text-gray-400">Risk Profile</p>
          <p>Moderate</p>
        </div>

        <div>
          <p className="text-gray-400">Location</p>
          <p>India</p>
        </div>

      </div>

    </div>
  );
}

export default ProfileSnapshot;