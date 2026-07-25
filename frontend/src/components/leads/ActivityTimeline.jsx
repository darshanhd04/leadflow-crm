import { useEffect, useState } from "react";
import { getLeadActivities } from "../../services/leadService";
import {
  FaUserPlus,
  FaEdit,
  FaStickyNote,
  FaTrash,
} from "react-icons/fa";

function ActivityTimeline({ leadId }) {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActivities();
  }, [leadId]);

  const fetchActivities = async () => {
    try {
      const data = await getLeadActivities(leadId);
      setActivities(data.activities || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (action) => {
    switch (action) {
      case "Lead Created":
        return <FaUserPlus className="text-green-600" />;

      case "Lead Updated":
        return <FaEdit className="text-blue-600" />;

      case "Note Added":
        return <FaStickyNote className="text-yellow-600" />;

      case "Lead Deleted":
        return <FaTrash className="text-red-600" />;

      default:
        return <FaEdit className="text-gray-600" />;
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6">
        Activity Timeline
      </h2>

      {loading ? (
        <p>Loading activities...</p>
      ) : activities.length === 0 ? (
        <p className="text-gray-500">
          No activity found.
        </p>
      ) : (
        <div className="space-y-5">
          {activities.map((activity) => (
            <div
              key={activity._id}
              className="flex gap-4 border-l-4 border-blue-500 pl-4"
            >
              <div className="mt-1">
                {getIcon(activity.action)}
              </div>

              <div>
                <h4 className="font-semibold">
                  {activity.action}
                </h4>

                <p className="text-gray-600">
                  {activity.description}
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  {activity.user?.fullName || "System"} •{" "}
                  {new Date(
                    activity.createdAt
                  ).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ActivityTimeline;