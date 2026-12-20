import{R as t}from"./iframe-Dtstr-80.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DXAOv_pa.js";import{R as l}from"./zIndexSlice-6t19l3O7.js";import{C as x}from"./ComposedChart-COnLSSkc.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DpWKkCW7.js";import{L as a}from"./Line-CzLqr1zP.js";import{X as c}from"./XAxis-ePFflmOH.js";import{T as g}from"./Tooltip-D0FNeCtd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DLzaOmTV.js";import"./get-DkFe6FfX.js";import"./Label-dLbq9oCo.js";import"./Text-Dr_RJQYI.js";import"./ZIndexLayer-C5c0Gd4n.js";import"./index-ReaZJzKQ.js";import"./index-S0Dd73Vq.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B9T3PHfo.js";import"./redux-toolkit.esm-DcerfFMj.js";import"./axisSelectors-LdBcHd7H.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DEUIQN9k.js";import"./tags-1ets24TJ.js";import"./Layer-P5rBMK5b.js";import"./types-D9WK_DAL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-hxLjCcbF.js";import"./index-DEZfrj28.js";import"./index-CIZ-IzIX.js";import"./RechartsWrapper-DJWez_sn.js";import"./index-BBCRquAF.js";import"./fillDefinitions-CwNTYEqD.js";import"./CartesianChart-V9VN35Tn.js";import"./chartDataContext-G9Yhb2yM.js";import"./CategoricalChart-gxg7tXFd.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-b4iZ7St_.js";import"./Rectangle-yjiSSTKQ.js";import"./useAnimationId-7mHISXLp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B09yLCHZ.js";import"./tooltipContext-DBD8hPX9.js";import"./ErrorBarContext-DZnHff1Z.js";import"./activeStyles-D-rfIvGW.js";import"./SetGraphicalItem-DT7pWxSn.js";import"./getZIndexFromUnknown-B8IDD3Tz.js";import"./useEffectiveDataKey-BUJAcF4z.js";import"./getMaxDotSize-BhsVFSA4.js";import"./Curve-Cp5XXTh3.js";import"./step-Cj9h8vp9.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B2VDOnVH.js";import"./Dot-DGuJvu16.js";import"./Symbols-yNhzOiyp.js";import"./symbol-CekQlalB.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cikcu-FL.js";import"./Sector-CeHNr11K.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
