import { mediaQuery, UseMediaQuery } from '@/hooks/UseMediaQuery';
import { isSmartPhone } from '@/userAgent';

const ActivityTimeTable = () => {
  const isSmartphone = isSmartPhone() || UseMediaQuery(mediaQuery.smartphone);

  return (
    <div className="w-full max-w-[960px] mx-auto px-[80px]">
      <div className={isSmartphone ? 'overflow-x-auto' : ''}>
        <table className="min-w-[600px]">
          <thead>
            <tr>
              <th></th>
              <th>{'月曜日'}</th>
              <th>{'火曜日'}</th>
              <th>{'水曜日'}</th>
              <th>{'木曜日'}</th>
              <th>{'金曜日'}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{'開始'}</td>
              <td>{'16:30'}</td>
              <td>{'16:30'}</td>
              <td>{'16:30'}</td>
              <td>{'16:30'}</td>
              <td>{'16:30'}</td>
            </tr>
            <tr>
              <td>{'終了'}</td>
              <td>{'18:30'}</td>
              <td>{'18:30'}</td>
              <td>{'18:30'}</td>
              <td>{'18:30'}</td>
              <td>{'18:30'}</td>
            </tr>
          </tbody>
        </table>
      </div>
      {isSmartphone && <p>{'※横にスクロールできます'}</p>}
      <p>{'※2025年4月時点'}</p>
    </div>
  );
};

export default ActivityTimeTable;
