public class MoveToTarget : MonoBehaviour {
public GameObject target;
public float speed=3;
public float stopDistance=0.3;
// transform.position is read into a local first: the compiler types the bare legacy read as unknown in arithmetic.
void Update(){if(target==null)return;Vector3 here=transform.position;Vector3 delta=target.transform.position-here;float distance=Vector3.Distance(target.transform.position,here);if(distance>stopDistance&&distance>0)transform.position=here+delta/distance*Mathf.Min(speed*Time.deltaTime,distance-stopDistance);}
}
