import { EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { JavaUpload } from '@src/components/Upload/JavaUpload';
import I18N from '@src/lang/I18N';
import { Toast } from '@src/utils/Toast';
import {
  Button,
  Col,
  Collapse,
  Descriptions,
  Form,
  Input,
  InputNumber,
  Modal,
  Row,
  Select,
  Tag,
} from 'antd';
import type { FormInstance } from 'antd';
import type { RcFile, UploadFile } from 'antd/lib/upload/interface';
import { FC, useMemo, useState } from 'react';

import styles from './index.module.less';
import {
  hasTwGhgVersion,
  hasTwIsoVersion,
  REPORT_VERSION_TYPE,
  TwReportExt,
} from '../../twReportConfig';

export interface TwReportExtPanelProps {
  form: FormInstance;
  disabled?: boolean;
  versionTypeList?: number[];
  orgName?: string;
  calculatePeriodLabel?: string;
}

interface UploadItemLike {
  uid: string;
  name: string;
  status?: 'done' | 'uploading' | 'error' | 'removed';
  url?: string;
  response?: {
    code?: number;
    data?: {
      url?: string;
      name?: string;
    };
  };
  originFileObj?: RcFile;
}

export const TwReportExtPanel: FC<TwReportExtPanelProps> = ({
  form,
  disabled = false,
  versionTypeList = [],
  orgName,
  calculatePeriodLabel,
}) => {
  const [previewOpen, setPreviewOpen] = useState(false);

  const showGhg = hasTwGhgVersion(versionTypeList);
  const showIso = hasTwIsoVersion(versionTypeList);
  const showInventory = versionTypeList.includes(
    REPORT_VERSION_TYPE.twInventory,
  );

  const signatureImgUrl = Form.useWatch(
    ['twReportExt', 'signatureImg'],
    form,
  ) as string | undefined;

  const signatureFileList = useMemo<UploadFile[]>(() => {
    if (!signatureImgUrl) {
      return [];
    }
    return [
      {
        uid: 'tw-signature-img',
        name: I18N.enterpriseCarbonAccount2.twSignatureImg,
        status: 'done',
        url: signatureImgUrl,
      },
    ];
  }, [signatureImgUrl]);

  const assuranceOptions = useMemo(
    () => [
      {
        label: I18N.enterpriseCarbonAccount2.twAssuranceLimited,
        value: '有限保證等級',
      },
      {
        label: I18N.enterpriseCarbonAccount2.twAssuranceReasonable,
        value: '合理保證等級',
      },
    ],
    [],
  );

  const handleSignatureBeforeUpload = (file: RcFile) => {
    const allowed = [
      'image/jpeg',
      'image/png',
      'image/jpg',
      'image/webp',
    ].includes(file.type);
    if (!allowed) {
      Toast('warn', I18N.carbonFootprint.fileFormatIsIncorrect);
      return true;
    }
    return false;
  };

  const handleSignatureChange = (info: { fileList: UploadItemLike[] }) => {
    const latest = info.fileList[info.fileList.length - 1];
    if (!latest) {
      form.setFieldValue(['twReportExt', 'signatureImg'], undefined);
      return;
    }
    const uploadedUrl =
      latest.response?.code === 200 ? latest.response.data?.url : latest.url;
    if (uploadedUrl) {
      form.setFieldValue(['twReportExt', 'signatureImg'], uploadedUrl);
    }
  };

  const extSnapshot = (form.getFieldValue('twReportExt') || {}) as TwReportExt;
  const mainName = form.getFieldValue('mainName') as string | undefined;
  const mainPhone = form.getFieldValue('mainPhone') as string | undefined;
  const reportName = form.getFieldValue('reportName') as string | undefined;

  const collapseItems = [
    {
      key: 'companySign',
      label: I18N.enterpriseCarbonAccount2.twSectionCompanySign,
      children: (
        <Row gutter={24} className={styles.sectionGrid}>
          <Col span={8}>
            <Form.Item
              label={I18N.enterpriseCarbonAccount2.twVersionNo}
              name={['twReportExt', 'versionNo']}
            >
              <Input
                disabled={disabled}
                maxLength={32}
                placeholder={
                  I18N.enterpriseCarbonAccount2.twVersionNoPlaceholder
                }
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              label={I18N.enterpriseCarbonAccount2.twRepresentativeName}
              name={['twReportExt', 'representativeName']}
            >
              <Input
                disabled={disabled}
                maxLength={64}
                placeholder={I18N.carbonFootprint.pleaseEnter}
              />
            </Form.Item>
          </Col>
          {showIso && (
            <>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twCompanyEnName}
                  name={['twReportExt', 'companyEnName']}
                >
                  <Input
                    disabled={disabled}
                    maxLength={128}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twTaxId}
                  name={['twReportExt', 'taxId']}
                >
                  <Input
                    disabled={disabled}
                    maxLength={32}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twCapitalAmount}
                  name={['twReportExt', 'capitalAmount']}
                >
                  <Input
                    disabled={disabled}
                    maxLength={32}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twEstablishedDate}
                  name={['twReportExt', 'establishedDate']}
                >
                  <Input
                    disabled={disabled}
                    maxLength={32}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
            </>
          )}
          {showGhg && (
            <>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twApprover}
                  name={['twReportExt', 'approver']}
                >
                  <Input
                    disabled={disabled}
                    maxLength={64}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twReviewer}
                  name={['twReportExt', 'reviewer']}
                >
                  <Input
                    disabled={disabled}
                    maxLength={64}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twResponsibleDept}
                  name={['twReportExt', 'responsibleDept']}
                >
                  <Input
                    disabled={disabled}
                    maxLength={64}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twDeptManager}
                  name={['twReportExt', 'deptManager']}
                >
                  <Input
                    disabled={disabled}
                    maxLength={64}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twSignatureImg}
                  name={['twReportExt', 'signatureImg']}
                >
                  <div className={styles.uploadWrap}>
                    <JavaUpload
                      disabled={disabled}
                      maxCount={1}
                      listType='picture-card'
                      maxSize={5 * 1024 * 1024}
                      fileList={signatureFileList}
                      onFileCountChange={handleSignatureBeforeUpload}
                      onChange={info =>
                        handleSignatureChange(
                          info as { fileList: UploadItemLike[] },
                        )
                      }
                      onRemove={() => {
                        form.setFieldValue(
                          ['twReportExt', 'signatureImg'],
                          undefined,
                        );
                        return true;
                      }}
                    >
                      <div>
                        <PlusOutlined />
                        <div style={{ marginTop: 8 }}>
                          {I18N.carbonFootprint.uploadImages}
                        </div>
                      </div>
                    </JavaUpload>
                  </div>
                </Form.Item>
              </Col>
            </>
          )}
        </Row>
      ),
    },
    {
      key: 'thresholdFactor',
      label: I18N.enterpriseCarbonAccount2.twSectionThresholdFactor,
      children: (
        <Row gutter={24} className={styles.sectionGrid}>
          <Col span={8}>
            <Form.Item
              label={I18N.enterpriseCarbonAccount2.twSignificanceThreshold}
              name={['twReportExt', 'significanceThreshold']}
            >
              <InputNumber
                disabled={disabled}
                min={0}
                max={100}
                step={0.5}
                style={{ width: '100%' }}
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              label={I18N.enterpriseCarbonAccount2.twMaterialityThreshold}
              name={['twReportExt', 'materialityThreshold']}
            >
              <InputNumber
                disabled={disabled}
                min={0}
                max={100}
                step={0.5}
                style={{ width: '100%' }}
              />
            </Form.Item>
          </Col>
          {showIso && (
            <Col span={8}>
              <Form.Item
                label={I18N.enterpriseCarbonAccount2.twIndirectScoreThreshold}
                name={['twReportExt', 'indirectScoreThreshold']}
              >
                <InputNumber
                  disabled={disabled}
                  min={5}
                  max={25}
                  step={1}
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
          )}
          <Col span={8}>
            <Form.Item
              label={I18N.enterpriseCarbonAccount2.twPowerFactorYear}
              name={['twReportExt', 'powerFactorYear']}
            >
              <Input
                disabled={disabled}
                maxLength={16}
                placeholder={I18N.carbonFootprint.pleaseEnter}
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              label={I18N.enterpriseCarbonAccount2.twPowerFactorValue}
              name={['twReportExt', 'powerFactorValue']}
            >
              <Input
                disabled={disabled}
                maxLength={32}
                placeholder={I18N.carbonFootprint.pleaseEnter}
              />
            </Form.Item>
          </Col>
          {showIso && (
            <Col span={8}>
              <Form.Item
                label={I18N.enterpriseCarbonAccount2.twBiomassCO2}
                name={['twReportExt', 'biomassCO2']}
              >
                <Input
                  disabled={disabled}
                  maxLength={32}
                  placeholder='0.0000'
                />
              </Form.Item>
            </Col>
          )}
        </Row>
      ),
    },
    {
      key: 'verify',
      label: I18N.enterpriseCarbonAccount2.twSectionVerify,
      children: (
        <Row gutter={24} className={styles.sectionGrid}>
          {showGhg && (
            <>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twInternalVerifyDate}
                  name={['twReportExt', 'internalVerifyDate']}
                >
                  <Input
                    disabled={disabled}
                    maxLength={32}
                    placeholder='YYYY-MM-DD'
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twVerifyLeader}
                  name={['twReportExt', 'verifyLeader']}
                >
                  <Input
                    disabled={disabled}
                    maxLength={64}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twVerifyMembers}
                  name={['twReportExt', 'verifyMembers']}
                >
                  <Input
                    disabled={disabled}
                    maxLength={200}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twAssuranceLevel}
                  name={['twReportExt', 'assuranceLevel']}
                >
                  <Select disabled={disabled} options={assuranceOptions} />
                </Form.Item>
              </Col>
            </>
          )}
          {showIso && (
            <>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twGhgProcedureNo}
                  name={['twReportExt', 'ghgProcedureNo']}
                >
                  <Input
                    disabled={disabled}
                    maxLength={64}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twAuditProcedureNo}
                  name={['twReportExt', 'auditProcedureNo']}
                >
                  <Input
                    disabled={disabled}
                    maxLength={64}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twExternalVerifier}
                  name={['twReportExt', 'externalVerifier']}
                >
                  <Input
                    disabled={disabled}
                    maxLength={128}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twCat12AssuranceLevel}
                  name={['twReportExt', 'cat12AssuranceLevel']}
                >
                  <Select disabled={disabled} options={assuranceOptions} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twCat36AssuranceLevel}
                  name={['twReportExt', 'cat36AssuranceLevel']}
                >
                  <Select disabled={disabled} options={assuranceOptions} />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twVerifySchedule}
                  name={['twReportExt', 'verifySchedule']}
                >
                  <Input.TextArea
                    disabled={disabled}
                    rows={3}
                    maxLength={1000}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
            </>
          )}
        </Row>
      ),
    },
    {
      key: 'narrative',
      label: I18N.enterpriseCarbonAccount2.twSectionNarrative,
      children: (
        <Row gutter={24} className={styles.sectionGrid}>
          <Col span={24}>
            <Form.Item
              label={I18N.enterpriseCarbonAccount2.twControlMeasures}
              name={['twReportExt', 'controlMeasures']}
            >
              <Input.TextArea
                disabled={disabled}
                rows={4}
                maxLength={2000}
                placeholder={I18N.carbonFootprint.pleaseEnter}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              label={I18N.enterpriseCarbonAccount2.twBaseYearDesc}
              name={['twReportExt', 'baseYearDesc']}
            >
              <Input.TextArea
                disabled={disabled}
                rows={2}
                maxLength={1000}
                placeholder={I18N.carbonFootprint.pleaseEnter}
              />
            </Form.Item>
          </Col>
          {showGhg && (
            <>
              <Col span={24}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twScope3CalcNote}
                  name={['twReportExt', 'scope3CalcNote']}
                >
                  <Input.TextArea
                    disabled={disabled}
                    rows={2}
                    maxLength={1000}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twUncertaintySummary}
                  name={['twReportExt', 'uncertaintySummary']}
                >
                  <Input.TextArea
                    disabled={disabled}
                    rows={2}
                    maxLength={1000}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
            </>
          )}
          {showIso && (
            <>
              <Col span={24}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twPowerAllocationNote}
                  name={['twReportExt', 'powerAllocationNote']}
                >
                  <Input.TextArea
                    disabled={disabled}
                    rows={2}
                    maxLength={1000}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twSepticTankNote}
                  name={['twReportExt', 'septicTankNote']}
                >
                  <Input.TextArea
                    disabled={disabled}
                    rows={2}
                    maxLength={500}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label={I18N.enterpriseCarbonAccount2.twPurchasedGoodsNote}
                  name={['twReportExt', 'purchasedGoodsNote']}
                >
                  <Input.TextArea
                    disabled={disabled}
                    rows={2}
                    maxLength={500}
                    placeholder={I18N.carbonFootprint.pleaseEnter}
                  />
                </Form.Item>
              </Col>
            </>
          )}
        </Row>
      ),
    },
  ];

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <span className='title'>
            {I18N.enterpriseCarbonAccount2.twReportExtTitle}
          </span>
          <span className={styles.subtitle}>
            {I18N.enterpriseCarbonAccount2.twReportExtDesc}
          </span>
        </div>
        <div className={styles.tagRow}>
          {showGhg && (
            <Tag color='blue'>
              {I18N.enterpriseCarbonAccount2.twTemplateGhgTag}
            </Tag>
          )}
          {showIso && (
            <Tag color='green'>
              {I18N.enterpriseCarbonAccount2.twTemplateIsoTag}
            </Tag>
          )}
          {showInventory && (
            <Tag color='purple'>
              {I18N.enterpriseCarbonAccount2.twTemplateInventoryTag}
            </Tag>
          )}
          <Button
            size='small'
            icon={<EyeOutlined />}
            onClick={() => setPreviewOpen(true)}
          >
            {I18N.enterpriseCarbonAccount2.twPreviewTemplate}
          </Button>
        </div>
      </div>

      <Collapse
        className={styles.collapse}
        defaultActiveKey={['companySign', 'thresholdFactor']}
        items={collapseItems}
      />

      <Modal
        open={previewOpen}
        width={760}
        title={I18N.enterpriseCarbonAccount2.twPreviewModalTitle}
        footer={null}
        onCancel={() => setPreviewOpen(false)}
      >
        <div className={styles.previewSection}>
          <div className={styles.previewSectionTitle}>
            {I18N.enterpriseCarbonAccount2.twPreviewAutoFields}
          </div>
          <Descriptions bordered size='small' column={2}>
            <Descriptions.Item label={I18N.carbonFootprint.reportName}>
              {reportName || '-'}
            </Descriptions.Item>
            <Descriptions.Item
              label={I18N.enterpriseCarbonAccount2.accountingOrganization}
            >
              {orgName || '-'}
            </Descriptions.Item>
            <Descriptions.Item label={I18N.carbonFootprint3.accountingYear2}>
              {calculatePeriodLabel || '-'}
            </Descriptions.Item>
            <Descriptions.Item
              label={I18N.enterpriseCarbonAccount2.reportLanguage}
            >
              {I18N.components.traditionalChinese}
            </Descriptions.Item>
            <Descriptions.Item
              label={I18N.enterpriseCarbonAccount2.reportManager4}
            >
              {mainName || '-'}
            </Descriptions.Item>
            <Descriptions.Item
              label={I18N.enterpriseCarbonAccount2.reportManager3}
            >
              {mainPhone || '-'}
            </Descriptions.Item>
          </Descriptions>
        </div>

        <div className={styles.previewSection}>
          <div className={styles.previewSectionTitle}>
            {I18N.enterpriseCarbonAccount2.twPreviewExtFields}
          </div>
          <Descriptions bordered size='small' column={2}>
            <Descriptions.Item
              label={I18N.enterpriseCarbonAccount2.twVersionNo}
            >
              {extSnapshot.versionNo || '-'}
            </Descriptions.Item>
            <Descriptions.Item
              label={I18N.enterpriseCarbonAccount2.twRepresentativeName}
            >
              {extSnapshot.representativeName || '-'}
            </Descriptions.Item>
            {showIso && (
              <>
                <Descriptions.Item
                  label={I18N.enterpriseCarbonAccount2.twTaxId}
                >
                  {extSnapshot.taxId || '-'}
                </Descriptions.Item>
                <Descriptions.Item
                  label={I18N.enterpriseCarbonAccount2.twCapitalAmount}
                >
                  {extSnapshot.capitalAmount || '-'}
                </Descriptions.Item>
                <Descriptions.Item
                  label={I18N.enterpriseCarbonAccount2.twExternalVerifier}
                >
                  {extSnapshot.externalVerifier || '-'}
                </Descriptions.Item>
                <Descriptions.Item
                  label={I18N.enterpriseCarbonAccount2.twIndirectScoreThreshold}
                >
                  {extSnapshot.indirectScoreThreshold ?? '-'}
                </Descriptions.Item>
              </>
            )}
            {showGhg && (
              <>
                <Descriptions.Item
                  label={I18N.enterpriseCarbonAccount2.twApprover}
                >
                  {extSnapshot.approver || '-'}
                </Descriptions.Item>
                <Descriptions.Item
                  label={I18N.enterpriseCarbonAccount2.twReviewer}
                >
                  {extSnapshot.reviewer || '-'}
                </Descriptions.Item>
                <Descriptions.Item
                  label={I18N.enterpriseCarbonAccount2.twInternalVerifyDate}
                >
                  {extSnapshot.internalVerifyDate || '-'}
                </Descriptions.Item>
                <Descriptions.Item
                  label={I18N.enterpriseCarbonAccount2.twVerifyLeader}
                >
                  {extSnapshot.verifyLeader || '-'}
                </Descriptions.Item>
              </>
            )}
            <Descriptions.Item
              label={I18N.enterpriseCarbonAccount2.twSignificanceThreshold}
            >
              {extSnapshot.significanceThreshold != null
                ? `${extSnapshot.significanceThreshold}%`
                : '-'}
            </Descriptions.Item>
            <Descriptions.Item
              label={I18N.enterpriseCarbonAccount2.twMaterialityThreshold}
            >
              {extSnapshot.materialityThreshold != null
                ? `${extSnapshot.materialityThreshold}%`
                : '-'}
            </Descriptions.Item>
            <Descriptions.Item
              label={I18N.enterpriseCarbonAccount2.twPowerFactorValue}
            >
              {extSnapshot.powerFactorValue
                ? `${extSnapshot.powerFactorValue} (${
                    extSnapshot.powerFactorYear || '-'
                  })`
                : '-'}
            </Descriptions.Item>
            <Descriptions.Item
              label={I18N.enterpriseCarbonAccount2.twControlMeasures}
              span={2}
            >
              {extSnapshot.controlMeasures || '-'}
            </Descriptions.Item>
          </Descriptions>
        </div>

        <div className={styles.previewTip}>
          {I18N.enterpriseCarbonAccount2.twPreviewExportTip}
        </div>
      </Modal>
    </div>
  );
};
