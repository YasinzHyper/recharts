import{R as e}from"./iframe-BOWF0YJd.js";import{R as m}from"./zIndexSlice-y3g5f3kP.js";import{C as s}from"./ComposedChart-DmedlcRN.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Bqi5wV_g.js";import{X as f}from"./XAxis-CBxXntdJ.js";import{Y as l}from"./YAxis-D7DkaRO6.js";import{R as d}from"./ReferenceDot-DIMeA_V3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D2Vdjeip.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DGA4yTjQ.js";import"./index-BIhZcRKB.js";import"./index-BDYuYbct.js";import"./RechartsWrapper-6OaautvT.js";import"./axisSelectors-BgnBlLNO.js";import"./polarAxisSelectors-BX4sx54e.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-RkPTJOgE.js";import"./index-C175IBuv.js";import"./renderedTicksSlice-B1Tb4SIL.js";import"./index-BWW7EHU0.js";import"./fillDefinitions-BO6wOpcv.js";import"./CartesianChart-BiQ3ssiu.js";import"./chartDataContext-elxmOV5B.js";import"./CategoricalChart-BnVP_vL5.js";import"./CartesianAxis-BTNmCJ1E.js";import"./tags-1ets24TJ.js";import"./Layer-LnomMGR9.js";import"./Text-aBRNBg1Q.js";import"./ZIndexLayer-BN9L0sE4.js";import"./Label-tS2MBVpr.js";import"./types-CEgTdpw8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-bLyAdmST.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
