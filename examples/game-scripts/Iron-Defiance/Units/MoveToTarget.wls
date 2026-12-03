public class MoveToTarget : MonoBehaviour {
public GameObject target;
public float speed=3;
public float stopDistance=0.3;
void Update(){if(target==null)return;Vector3 delta=target.transform.position-transform.position;float distance=Vector3.Distance(target.transform.position,transform.position);if(distance>stopDistance&&distance>0)transform.position=transform.position+delta/distance*Mathf.Min(speed*Time.deltaTime,distance-stopDistance);}
}
