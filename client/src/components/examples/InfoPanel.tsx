import { AlertTriangle, Info, CheckCircle } from 'lucide-react';
import InfoPanel from '../InfoPanel';

export default function InfoPanelExample() {
  return (
    <div className="space-y-4 p-8">
      <InfoPanel
        icon={AlertTriangle}
        title="Beware of Fraud"
        message="Never share your OTP, PIN, or CVV with anyone. Government officials will never ask for these details over phone or SMS."
        type="warning"
        action={{
          label: 'Learn More',
          onClick: () => console.log('Navigate to fraud prevention')
        }}
      />
      
      <InfoPanel
        icon={Info}
        title="New Government Scheme Available"
        message="PM Vishwakarma Yojana applications are now open. Check if you're eligible for skill training and financial assistance."
        type="info"
        action={{
          label: 'View Scheme',
          onClick: () => console.log('View scheme details')
        }}
      />

      <InfoPanel
        icon={CheckCircle}
        title="Successfully Enrolled"
        message="You have been successfully enrolled in the Digital Literacy Program. Classes start next Monday."
        type="success"
        dismissible={false}
      />
    </div>
  );
}
