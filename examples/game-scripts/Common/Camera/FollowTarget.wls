public class FollowTarget : MonoBehaviour {
public GameObject target;
public Vector3 offset = new Vector3(0, 3, -6);
public float smooth = 5;
void LateUpdate(){if(target==null)return;transform.position=Vector3.Lerp(transform.position,target.transform.position+offset,Mathf.Clamp01(Time.deltaTime*smooth));}
}
